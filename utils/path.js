import path from "path";

export function createUrlFilePath (pathFile){
    return path.join(path.resolve(), ...pathFile.split('/').filter(Boolean));
}
