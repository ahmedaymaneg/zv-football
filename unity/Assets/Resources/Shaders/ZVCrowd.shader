Shader "ZV/Crowd"
{
    Properties
    {
        _Color ("Tint", Color) = (1,1,1,1)
        _Bob ("Bob Amount", Range(0,0.4)) = 0.09
    }
    SubShader
    {
        Tags { "RenderType"="Opaque" "Queue"="Geometry" }
        Pass
        {
            Tags { "LightMode"="ForwardBase" }
            CGPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #include "UnityCG.cginc"
            #include "UnityLightingCommon.cginc"

            fixed4 _Color;
            float _Bob;

            struct appdata
            {
                float4 vertex : POSITION;
                float3 normal : NORMAL;
                fixed4 color : COLOR;
            };

            struct v2f
            {
                float4 pos : SV_POSITION;
                fixed4 color : COLOR;
                float3 n : TEXCOORD1;
            };

            v2f vert (appdata v)
            {
                v2f o;
                float3 wp = mul(unity_ObjectToWorld, v.vertex).xyz;
                float phase = wp.x * 0.6 + wp.z * 0.8;
                float bob = sin(_Time.y * 2.2 + phase) * _Bob;
                v.vertex.y += bob;
                o.pos = UnityObjectToClipPos(v.vertex);
                o.n = UnityObjectToWorldNormal(v.normal);
                o.color = v.color;
                return o;
            }

            fixed4 frag (v2f i) : SV_Target
            {
                float3 n = normalize(i.n);
                float3 l = normalize(_WorldSpaceLightPos0.xyz);
                float ndl = dot(n, l) * 0.4 + 0.6;
                float3 col = i.color.rgb * _Color.rgb * (UNITY_LIGHTMODEL_AMBIENT.rgb + ndl * _LightColor0.rgb * 0.85);
                return fixed4(col, 1.0);
            }
            ENDCG
        }
    }
    Fallback "Unlit/Color"
}
