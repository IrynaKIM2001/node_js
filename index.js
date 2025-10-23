const fsPromises=require('node:fs/promises');
const { EventEmitter } =require('node:events');
const path = require('node:path');

const emitter = new EventEmitter();
const eventName = 'createFolderEvent';

emitter.on(eventName, async (folderNumber) => {
        const folderName = `folder${folderNumber}`;

        const folderPath = path.join(__dirname, 'baseFolder', folderName);
        await fsPromises.mkdir(folderPath, { recursive: true });
        const folderStats = await fsPromises.stat(folderPath);
                console.log(`${folderPath} - (Папка: ${folderStats.isDirectory()})`);

                for(let i=1;i<=5;i++){
                        const fileName = `file_${i}.txt`;
                        const filePath = path.join(folderPath, fileName);
                        await fsPromises.writeFile(filePath, `Це файл у папці ${folderName}`);
                        const fileStats = await fsPromises.stat(filePath);
                        console.log(`${filePath} - (Файл: ${fileStats.isFile()})`);
                }
});
(async () => {
        const baseFolderPath = path.join(__dirname, 'baseFolder');
        await fsPromises.mkdir(baseFolderPath, { recursive: true });
        const baseFolderStats = await fsPromises.stat(baseFolderPath);
        console.log(`${baseFolderPath} - (Папка: ${baseFolderStats.isDirectory()})`)

                emitter.emit(eventName,1);
                emitter.emit(eventName,2);
                emitter.emit(eventName,3);
                emitter.emit(eventName,4);
                emitter.emit(eventName,5);
})();


