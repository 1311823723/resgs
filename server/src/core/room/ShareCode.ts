import pako from 'pako';
import { RoomOption } from '../types';

export class ShareCode {
    //生成分享码
    static encode(data: any) {
        try {
            const jsonString = JSON.stringify(data);
            const compressed = pako.deflate(jsonString);
            let binaryString = '';
            for (let i = 0; i < compressed.length; i++) {
                binaryString += String.fromCharCode(compressed[i]);
            }
            // Base64 编码
            const base64String = this.base64Encode(binaryString);
            // return base64String.match(/.{1,4}/g)?.join('-') || base64String;
            return base64String;
        } catch (error) {
            throw new Error('编码失败');
        }
    }
    // 解析分享码
    static decode(code: string): any {
        try {
            // const cleanCode = code.replace(/[^A-Za-z0-9+/=]/g, '');
            const cleanCode = code;
            const binaryString = this.base64Decode(cleanCode);
            const bytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
            }
            const decompressed = pako.inflate(bytes, { to: 'string' });
            const data: RoomOption = JSON.parse(decompressed);
            return data;
        } catch (error) {
            throw new Error('解码失败');
        }
    }

    /**
     * 跨环境的 Base64 编码
     */
    static base64Encode(str: string): string {
        if (typeof btoa !== 'undefined') {
            // 浏览器环境
            return btoa(str);
        } else {
            // Node.js 环境
            return Buffer.from(str).toString('base64');
        }
    }

    /**
     * 跨环境的 Base64 解码
     */
    static base64Decode(str: string): string {
        if (typeof atob !== 'undefined') {
            // 浏览器环境
            return atob(str);
        } else {
            // Node.js 环境
            return Buffer.from(str, 'base64').toString('utf8');
        }
    }
}
