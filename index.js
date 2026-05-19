import {Client} from "@elastic/elasticsearch";
import {parsePdfData} from "./utils/docs.js";
const client = new Client({node:'http://localhost:9200'});
// parsePdfData('/docs/BaoCaoThucTap_LuuMinhHieu_221230838.pdf').then((data) => {
//     client.index({index:'docs',document:{arrText: data.pages}}).then((res) => {console.log(res)});});
// client.indices.create({
//     index:'docs'
// }).then((data) => {console.log(data)});

const main = async () => {
    const dataPdf = await parsePdfData('/docs/BaoCaoThucTap_LuuMinhHieu_221230838.pdf');
    // const a = await client.bulk({operations:[
    //         {index:{_index:'docs'}},{
    //         name:"baocao",
    //             data: dataPdf.pages.map(page=>page.text),
    //         }
    //     ]})
    console.log((await client.search({index: "docs",query:{
        match:{data: "api flow"}
        }})).hits.hits)
}
main();
