import{t as e}from"./line-layer-BVTiCcl2.js";var t=`#version 300 es\r
#define SHADER_NAME line-layer-vertex-shader\r
\r
in vec3 positions;\r
in vec3 instanceSourcePositions;\r
in vec3 instanceTargetPositions;\r
in vec3 instanceSourcePositions64Low;\r
in vec3 instanceTargetPositions64Low;\r
in vec4 instanceColors;\r
in vec3 instancePickingColors;\r
in float instanceWidths;\r
\r
out vec4 vColor;\r
out vec2 uv;\r
\r
// offset vector by strokeWidth pixels\r
// offset_direction is -1 (left) or 1 (right)\r
vec2 getExtrusionOffset(vec2 line_clipspace, float offset_direction, float width) {\r
  // normalized direction of the line\r
  vec2 dir_screenspace = normalize(line_clipspace * project.viewportSize);\r
  // rotate by 90 degrees\r
  dir_screenspace = vec2(-dir_screenspace.y, dir_screenspace.x);\r
\r
  return dir_screenspace * offset_direction * width / 2.0;\r
}\r
\r
vec3 splitLine(vec3 a, vec3 b, float x) {\r
  float t = (x - a.x) / (b.x - a.x);\r
  return vec3(x, mix(a.yz, b.yz, t));\r
}\r
\r
void main(void) {\r
  geometry.worldPosition = instanceSourcePositions;\r
  geometry.worldPositionAlt = instanceTargetPositions;\r
\r
  vec3 source_world = instanceSourcePositions;\r
  vec3 target_world = instanceTargetPositions;\r
  vec3 source_world_64low = instanceSourcePositions64Low;\r
  vec3 target_world_64low = instanceTargetPositions64Low;\r
\r
  if (line.useShortestPath > 0.5 || line.useShortestPath < -0.5) {\r
    source_world.x = mod(source_world.x + 180., 360.0) - 180.;\r
    target_world.x = mod(target_world.x + 180., 360.0) - 180.;\r
    float deltaLng = target_world.x - source_world.x;\r
\r
    if (deltaLng * line.useShortestPath > 180.) {\r
      source_world.x += 360. * line.useShortestPath;\r
      source_world = splitLine(source_world, target_world, 180. * line.useShortestPath);\r
      source_world_64low = vec3(0.0);\r
    } else if (deltaLng * line.useShortestPath < -180.) {\r
      target_world.x += 360. * line.useShortestPath;\r
      target_world = splitLine(source_world, target_world, 180. * line.useShortestPath);\r
      target_world_64low = vec3(0.0);\r
    } else if (line.useShortestPath < 0.) {\r
      // Line is not split, abort\r
      gl_Position = vec4(0.);\r
      return;\r
    }\r
  }\r
\r
  // Position\r
  vec4 source_commonspace;\r
  vec4 target_commonspace;\r
  vec4 source = project_position_to_clipspace(source_world, source_world_64low, vec3(0.), source_commonspace);\r
  vec4 target = project_position_to_clipspace(target_world, target_world_64low, vec3(0.), target_commonspace);\r
\r
  // linear interpolation of source & target to pick right coord\r
  float segmentIndex = positions.x;\r
  vec4 p = mix(source, target, segmentIndex);\r
  geometry.position = mix(source_commonspace, target_commonspace, segmentIndex);\r
  uv = positions.xy;\r
  geometry.uv = uv;\r
  geometry.pickingColor = instancePickingColors;\r
\r
  // Multiply out width and clamp to limits\r
  float widthPixels = clamp(\r
    project_size_to_pixel(instanceWidths * line.widthScale, line.widthUnits),\r
    line.widthMinPixels, line.widthMaxPixels\r
  );\r
\r
  // --- extrude: shift the whole stroke to the RIGHT so inner edge sits on the centerline ---\r
  // Compute screen-space normal (pixels)\r
  vec2 dir_clipspace = target.xy - source.xy;\r
  vec2 dir_screenspace = normalize(dir_clipspace * project.viewportSize);\r
  vec2 normal_screenspace = vec2(-dir_screenspace.y, dir_screenspace.x);\r
\r
  // Map positions.y (-1 or +1) -> sideFactor (0 or 1):\r
  //  - positions.y == -1 => sideFactor = 0  (inner edge, on the centerline)\r
  //  - positions.y == +1 => sideFactor = 1  (outer edge, widthPixels away to the right)\r
  float sideFactor = udata.offsetDirection * (positions.y + 1.0) * 0.5;\r
\r
  // Final offset in *pixels*\r
  vec2 offset_pixels = normal_screenspace * sideFactor * widthPixels;\r
\r
  // If the stroke ends up on the left instead of the right, flip the normal:\r
  // offset_pixels = -offset_pixels;\r
\r
  vec3 offset = vec3(offset_pixels, 0.0);\r
  DECKGL_FILTER_SIZE(offset, geometry);\r
  DECKGL_FILTER_GL_POSITION(p, geometry);\r
  gl_Position = p + vec4(project_pixel_size_to_clipspace(offset.xy), 0.0, 0.0);\r
\r
  // Color\r
  vColor = vec4(instanceColors.rgb, instanceColors.a * layer.opacity);\r
  DECKGL_FILTER_COLOR(vColor, geometry);\r
}\r
`,n={NONE:0,LEFT:1,RIGHT:-1},r={name:`udata`,vs:`layout(std140) uniform udataUniforms {
  float offsetDirection;
} udata;
`,uniformTypes:{offsetDirection:`f32`}},i=class extends e{initializeState(){super.initializeState()}getShaders(){let e=super.getShaders();return e.vs=t,e.modules=[...e.modules,r],e}updateState(e){let{props:t,oldProps:n,changeFlags:r}=e;super.updateState(e);let i={offsetDirection:t.offsetDirection};for(let e of this.getModels())e.shaderInputs.setProps({udata:i})}};i.layerName=`LineOffsetLayer`,i.defaultProps={bearing:0,offsetDirection:n.RIGHT};export{n,i as t};