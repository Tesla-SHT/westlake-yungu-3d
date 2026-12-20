// Rasterise a shutter exposure of explicit 3-D snow trajectories.
// Inputs are centre, velocity over the open shutter, depth, radius in
// pixels, circle-of-confusion radius, opacity, and display-linear BGR.
// Each sample tests its own depth, even at roof or tree silhouettes.
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstddef>

namespace {
inline float clamp01(float x) {
    return std::max(0.f, std::min(1.f,x));
}

inline float smooth(float x) {
    float u=clamp01(x);
    return u*u*(3.f-2.f*u);
}

struct Crystal {
    float u,v,du,dv,z,dz,radius,coc,opacity,blue,green,red;
};
static_assert(sizeof(Crystal)==sizeof(float)*12,"unexpected packed row size");
}

extern "C" std::int64_t yungu_snow(float *plate, const std::uint16_t *depth,
                                   int width, int height, const Crystal *rows,
                                   std::size_t count) {
    std::int64_t visible=0;
    constexpr float far_plane=1600.f;
    constexpr float unit=1599.75f/65535.f;
    for (std::size_t i=0;i<count;++i) {
        const auto &s=rows[i];
        if (!(s.radius>0.f) || !(s.z>.15f)) continue;
        // Preserve projected area through defocus and subpixel sampling.
        float r2=s.radius*s.radius;
        float spread=std::sqrt(r2+s.coc*s.coc+.29f);
        float penumbra=std::min(spread,.61f+.32f*s.coc+.24f*s.radius);
        float outer=spread+.53f*penumbra;
        float shift=std::sqrt(s.du*s.du+s.dv*s.dv);
        if (shift>1.5f*width) continue;
        if (outer>height*.12f) continue;
        int steps=std::clamp(int(std::ceil(shift/std::max(.59f,.49f*spread))),1,79);
        float alpha=s.opacity*r2/(spread*spread);
        if (alpha<.00019f) continue;
        bool touched=false;
        // Integrate the area under a moving, softened disc. Quantising
        // coverage into several alpha layers would make long trails darker.
        float inv=(1.f/steps);
        float weight=alpha*inv;
        float near_x = s.u-std::abs(s.du)*.5f-outer;
        float far_x = s.u+std::abs(s.du)*.5f+outer;
        float near_y = s.v-std::abs(s.dv)*.5f-outer;
        float far_y = s.v+std::abs(s.dv)*.5f+outer;
        if (near_x>=width || far_x<0 || near_y>=height || far_y<0) continue;
        for (int j=0;j<steps;++j) {
            float t=(j+.5f)*inv-.5f;
            float x=s.u+t*s.du;
            float y=s.v+t*s.dv;
            float z=s.z+t*s.dz;
            int left=std::max(0,int(std::floor(x-outer)));
            int right=std::min(width-1,int(std::ceil(x+outer)));
            int bottom=std::max(0,int(std::floor(y-outer)));
            int top=std::min(height-1,int(std::ceil(y+outer)));
            for (int py=bottom;py<=top;++py) {
                float dy=py+.5f-y;
                for (int px=left;px<=right;++px) {
                    float dx=px+.5f-x;
                    float sq=dx*dx+dy*dy;
                    if (sq>=outer*outer) continue;
                    auto pos=std::size_t(py)*width+px;
                    float front=far_plane-float(depth[pos])*unit-z;
                    if (front<=0.f) continue;
                    float edge=smooth((outer-std::sqrt(sq))/penumbra);
                    float w=weight*edge*std::min(1.f,front/.084f);
                    float *bgr=plate+3*pos;
                    bgr[0]+=w*(s.blue-bgr[0]);
                    bgr[1]+=w*(s.green-bgr[1]);
                    bgr[2]+=w*(s.red-bgr[2]);
                    touched=true;
                }
            }
        }
        visible+=touched;
    }
    return visible;
}
