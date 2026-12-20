varying vec2 vUv;
uniform float uScrollSpeed;

void main(){
    vec3 pos = position;
    float normalizeY = pos.x / 0.75;

    float curveFactor;
    curveFactor = 1.0 - normalizeY * normalizeY * 1.4;
    
    pos.z += uScrollSpeed * curveFactor;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    vUv = uv;
}