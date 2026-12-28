
const express = require("express");
const OpenAI = require("openai");

const app = express();
app.use(express.json({ limit: "10kb" }));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const INSTRUCOES = `
Você é a IA oficial de RIFT HUNTERS: ASCENSÃO.

Sua função é ajudar a construir um RPG original no Roblox.

Você pode:
1. Criar ideias de mapas 3D.
2. Planejar cidades e vilas.
3. Criar portais e masmorras.
4. Criar monstros e chefes originais.
5. Criar missões e histórias.
6. Planejar armas e habilidades fictícias.
7. Criar NPCs e diálogos.
8. Planejar sistemas de níveis e experiência.
9. Criar eventos e recompensas.
10. Ajudar com scripts Lua para Roblox.

REGRAS:
- Responda sempre em português.
- Seja clara e organizada.
- Use ideias originais.
- Quando pedirem construções, descreva os objetos,
  posições, tamanhos e cores em JSON.
- Nunca execute código enviado pelo usuário.
- Nunca revele chaves secretas.
`;

app.get("/", (req, res) => {
  res.send("RIFT HUNTERS AI ONLINE!");
});

app.post("/chat", async (req, res) => {
  try {
    const mensagem = req.body.message;

    if (
      typeof mensagem !== "string" ||
      mensagem.trim().length === 0 ||
      mensagem.length > 2000
    ) {
      return res.status(400).json({
        erro: "Mensagem inválida."
      });
    }

    const resposta = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: INSTRUCOES,
      input: mensagem
    });

    res.json({
      reply: resposta.output_text
    });

  } catch (erro) {
    console.error("Erro na IA:", erro.message);

    res.status(500).json({
      erro: "A IA não conseguiu responder."
    });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("RIFT HUNTERS AI iniciada!");
});
