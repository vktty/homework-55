import * as fs from 'node:fs/promises';

// 1
async function writeFileAsync(filename: string, content: string) {
    try {
        const result = await fs.writeFile(filename, content, { flag: 'wx' });
        console.log('A new file is created');
        return result;
    } catch (error: any) {
        if (error.code === 'EEXIST') {
            console.error(`Error: ${filename} already exists`);
        } else {
            console.error(`Error while writing a file: ${error.message}`);
        }
    }
}

writeFileAsync('example.txt', 'Привіт, це тестовий файл!');

2;
async function readFileAsync(filename: string) {
    try {
        const result = await fs.readFile(filename, 'utf-8');
        console.log('File has been read');
        return result;
    } catch (error: any) {
        if (error.code === 'ENOENT') {
            console.error(`Error: ${filename} doesn't exist`);
        } else {
            console.error(`Error while reading a file: ${error.message}`);
        }
    }
}

readFileAsync('example.txt')
    .then((content) => {
        console.log('Прочитаний вміст:', content);
    })
    .catch((error) => {
        console.error('Помилка:', error);
    });

// 3
async function deleteFileAsync(filename: string) {
    try {
        await fs.unlink(filename);
        console.log(`${filename} deleted successfully`);
    } catch (error: any) {
        if (error.code === 'ENOENT') {
            console.error(`Error: ${filename} doesn't exist`);
        } else {
            console.error(`Error while deleting a file: ${error.message}`);
        }
    }
}

writeFileAsync('example.txt', 'Привіт, це тестовий файл!').then(() => {
    deleteFileAsync('example.txt');
});
