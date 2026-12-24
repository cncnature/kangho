# gen.sh out seed WxH steps prompt
cd /tmp/zi; W=${3%x*}; H=${3#*x}
sd/build/bin/sd-cli --diffusion-model z.gguf --vae vae.safetensors --llm qwen.gguf -p "$5" --cfg-scale 1.0 --steps $4 -W $W -H $H -s $2 --attn-type off,diffusion=flash -t 4 -o $1 2>&1 | tr '\r' '\n' | grep -iE "error|took|completed|taking|generat.*in|s/it" | tail -14
