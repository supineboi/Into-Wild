varying vec2 vUv;
uniform sampler2D uTexture;
uniform vec3 uTint;
uniform float uMix;

void main(){
    vec4 textureColor = texture2D(uTexture, vUv);
    textureColor.rgb = mix(textureColor.rgb, uTint, uMix);
    gl_FragColor = textureColor;
}