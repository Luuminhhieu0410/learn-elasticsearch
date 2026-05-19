import OpenAI from "openai";
import "dotenv/config";

export const openAI = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
export async function openAIChat(input = [], model = "gpt-5.2" ) {
    try {
        return await openAI.responses.create({model:model,input:input});
    } catch (error) {
        console.log('error openAI chat ', error)
        return null;
    }
}
export async function embeddingInputData(input, encoding_format = 'float' , model = "text-embedding-3-small") {
    try {
        return await openAI.embeddings.create({
            model: model,
            input: input,
            encoding_format: encoding_format,
        });
    }
    catch (error) {
        console.log('error embedding data ', error)
        return null;
    }
}