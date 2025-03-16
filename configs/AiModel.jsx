const {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} = require("@google/generative-ai");

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash",
});

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 40,
  maxOutputTokens: 8192,
  responseMimeType: "application/json",
};

export const generateScript = model.startChat({
  generationConfig,
  history: [
    {
      role: "user",
      parts: [
        {text: "write a two different script for 30 seconds video on topic: Kids Story. Give me response in JSON format and follow the schema:\n\n{\nscripts: [\n{\ncontent: \"\n},\n],\n}"},
      ],
    },
    {
      role: "model",
      parts: [
        {text: "```json\n{\n  \"scripts\": [\n    {\n      \"content\": \"**(Video opens with a close-up on a colorful, illustrated book titled 'The Little Seed'.)**\\n\\n**(Narrator, warm and inviting voice):** Have you ever wondered where big, strong trees come from? It all starts with something small... very, very small.\\n\\n**(Camera zooms out to show a child's hands gently opening the book. Animated sparkles appear around the seed illustration.)**\\n\\n**(Narrator):** A tiny seed, full of dreams! Buried deep in the earth, watered by the rain, and warmed by the sun...\\n\\n**(Quick cuts showing animated time-lapse: seed sprouting, growing into a seedling, and finally a small tree with leaves.)**\\n\\n**(Narrator):** ...it grows and grows! A little seed can become something amazing! \\n\\n**(Final shot of a child smiling at a vibrant, animated tree. Text on screen: 'Every little thing has potential.')**\"\n    },\n    {\n      \"content\": \"**(Video opens with a wide shot of a child building a tower out of blocks. Upbeat, playful music plays.)**\\n\\n**(Child (voiceover, enthusiastic):** I'm building the tallest tower EVER!\\n\\n**(The tower wobbles and falls.)**\\n\\n**(Child (voiceover, slightly discouraged):** Uh oh...\\n\\n**(Close-up on the child's face. They look thoughtful for a moment, then a determined expression appears.)**\\n\\n**(Child (voiceover, resolute):** That's okay! I'll just build it even better this time!\\n\\n**(Time-lapse of the child rebuilding the tower, making adjustments and reinforcing it. The tower grows taller and stronger.)**\\n\\n**(Final shot of the child proudly standing next to the towering block structure. They beam with accomplishment.)**\\n\\n**(Text on screen: 'Keep trying! Even when things get tough.')**\"\n    }\n  ]\n}\n```"},
      ],
    },
  ],
});

export const GenerateImageScript = model.startChat({
  generationConfig,
  history: [
    {
      role: "user",
      parts: [
        {text: "Generate Image prompt of Cinematic style with all the details for each scene for 30 seconds video: script: Once upon a time, in a land filled with sparkling rivers, lived a little firefly named Flicker. Flicker was different; his light was very dim. He tried and tried to shine brightly like the other fireflies, but nothing worked. One night, lost and sad, he stumbled upon a group of caterpillars huddled in the dark. Scared, they whispered they couldn't find their way back to their leaves. Flicker, even with his small light, guided them. The caterpillars cheered. Flicker realized that even a little light could make a big difference.\n\nJust give specifying image prompt depends on the story line\n\nDo not give camera angle image prompt\n\nGive output of JSON only\n\nFollow the following schema and return JSON data (Max 4-5 images)\n\n[\n{\nimagePrompt: '',\nsceneContent: '<Script Content>'\n}\n]"},
      ],
    },
    {
      role: "model",
      parts: [
        {text: "```json\n[\n  {\n    \"imagePrompt\": \"A whimsical land with sparkling rivers under a twilight sky. Lush green foliage reflects the water. Tiny, bioluminescent fireflies twinkle in the background, their lights casting soft glows. In the foreground, a single firefly, Flicker, with a very faint light, looks dejected.\",\n    \"sceneContent\": \"Once upon a time, in a land filled with sparkling rivers, lived a little firefly named Flicker. Flicker was different; his light was very dim.\"\n  },\n  {\n    \"imagePrompt\": \"Close-up shot of Flicker struggling to ignite his light. The other fireflies are shown as bright, blurry orbs in the distance. Focus on Flicker's determined but frustrated expression.\",\n    \"sceneContent\": \"He tried and tried to shine brightly like the other fireflies, but nothing worked.\"\n  },\n  {\n    \"imagePrompt\": \"A dark forest scene with a group of caterpillars huddled together, looking lost and afraid. The only source of light is Flicker's faint glow, barely illuminating their faces.\",\n    \"sceneContent\": \"One night, lost and sad, he stumbled upon a group of caterpillars huddled in the dark. Scared, they whispered they couldn't find their way back to their leaves.\"\n  },\n  {\n    \"imagePrompt\": \"Flicker leads the caterpillars through the dark forest, his small light acting as a beacon. The caterpillars are smiling and looking up at Flicker with gratitude. The forest path is partially illuminated.\",\n    \"sceneContent\": \"Flicker, even with his small light, guided them. The caterpillars cheered.\"\n  },\n  {\n    \"imagePrompt\": \"Flicker is now glowing with a soft, contented light, surrounded by grateful caterpillars. He realizes that even a little light can make a big difference. The fireflies in background shining more brightly.\",\n    \"sceneContent\": \"Flicker realized that even a little light could make a big difference.\"\n  }\n]\n```\n"},
      ],
    },
  ],
});

// const result = await chatSession.sendMessage("INSERT_INPUT_HERE");
// console.log(result.response.text());