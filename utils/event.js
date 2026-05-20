import {EventEmitter} from 'events';
import {parsePdfData} from "./docs.js";

export const event = new EventEmitter();
event.on('sendfile', async (file) => {
    const data = await parsePdfData(file.path);
    const chunks = chunkBySection(data.pages);

    console.log('>>>' , chunks);
})
function cleanPdfText(text) {
    return text
        // bỏ số trang đứng riêng
        .replace(/^\d+\s*$/gm, "")

        // nối từ bị cắt dòng
        .replace(/(\S)\n(\S)/g, (m, a, b) => {
            // nếu dòng trước không kết thúc câu thì nối
            if (!/[.!?:]$/.test(a)) {
                return `${a} ${b}`;
            }
            return `${a}\n${b}`;
        })

        // bỏ khoảng trắng dư
        .replace(/[ \t]+/g, " ")
        .replace(/\n{2,}/g, "\n")
        .trim();
}

function chunkBySection(pages) {
    // merge pages
    const fullText = pages
        .map(page => page.text)
        .join("\n");

    const cleaned = cleanPdfText(fullText);
    // split theo heading:
    // 1.1 xxx
    // 1.2.3 xxx
    const sections = cleaned
        .split(/(?=^\d+\.\d+(\.\d+)*\s+.+$)/gm).filter(Boolean);

    console.log(sections);

    return sections.map((section, index) => {
        const lines = section.split("\n");

        const title = lines[0];

        return {
            id: index + 1,
            section: title,
            text: section
        };
    });
}