Shader "ZV/Toon"
{
    Properties
    {
        _Color ("Tint", Color) = (1,1,1,1)
        _MainTex ("Texture", 2D) = "white" {}
        _Wrap ("Shade Wrap", Range(0,1)) = 0.45
        _Rim ("Rim", Range(0,3)) = 0.45
        _RimColor ("Rim Color", Color) = (1,1,1,1)
    }
    SubShader
    {
        Tags { "RenderType"="Opaque" "Queue"="Geometry" }
        LOD 100
        Pass
        {
            Tags { "LightMode"="ForwardBase" }
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"
            #include "UnityLightingCommon.cginc"

            sampler2D _MainTex;
            float4 _MainTex_ST;
            fixed4 _Color;
            fixed4 _RimColor;
            float _Wrap;
            float _Rim;

            struct appdata
            {
                float4 vertex : POSITION;
                float3 normal : NORMAL;
                float2 uv : TEXCOORD0;
                fixed4 color : COLOR;
            };

            struct v2f
            {
                float4 pos : SV_POSITION;
                float2 uv : TEXCOORD0;
                float3 n : TEXCOORD1;
                float3 wpos : TEXCOORD2;
                fixed4 color : COLOR;
            };

            v2f vert (appdata v)
            {
                v2f o;
                o.pos = UnityObjectToClipPos(v.vertex);
                o.uv = TRANSFORM_TEX(v.uv, _MainTex);
                o.n = UnityObjectToWorldNormal(v.normal);
                o.wpos = mul(unity_ObjectToWorld, v.vertex).xyz;
                o.color = v.color;
                return o;
            }

            fixed4 frag (v2f i) : SV_Target
            {
                float3 n = normalize(i.n);
                float3 l = normalize(_WorldSpaceLightPos0.xyz);
                float ndl = dot(n, l) * 0.5 + 0.5;
                float edge = saturate(_Wrap);
                float ramp = smoothstep(0.5 - edge * 0.5, 0.5 + edge * 0.5 + 0.001, ndl);
                float3 tex = tex2D(_MainTex, i.uv).rgb;
                float3 baseCol = tex * _Color.rgb * i.color.rgb;
                float3 amb = UNITY_LIGHTMODEL_AMBIENT.rgb;
                float3 viewDir = normalize(UnityWorldSpaceViewDir(i.wpos));
                float rim = pow(1.0 - saturate(dot(n, viewDir)), 3.0) * _Rim;
                float3 col = baseCol * (amb + ramp * _LightColor0.rgb) + _RimColor.rgb * rim * 0.35;
                return fixed4(col, 1.0);
            }
            ENDCG
        }
    }
    Fallback "Unlit/Color"
}
