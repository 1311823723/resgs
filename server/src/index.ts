import express from 'express';
import { createServer } from 'http';
import cors from 'cors';
import { sgs } from './core/sgs';
import extensions from './core/extensions.config';
import bodyParser from 'body-parser';
import { Server } from 'colyseus';
import { WebSocketTransport } from '@colyseus/ws-transport';
import { GameRoom } from './rooms/game';
import { monitor } from '@colyseus/monitor';
import { playground } from '@colyseus/playground';
import { CustomLobbyRoom } from './rooms/lobby';
import { createAuthRouter } from './routes/auth';
import { UserService } from './db/services/UserService';
import { BanService } from './db/services/BanService';
import { UserManager } from './UserManager';
import { createAdminRouter } from './routes/admin';
import { setupBanCleanup } from './scripts/banCleanup';
import { createAppRouter } from './routes/app';
import { connectToDatabase } from './db';
import { setupUserCleanup } from './scripts/userCleanup';
import { uWebSocketsTransport } from '@colyseus/uwebsockets-transport';
import { GeneralData } from './core/general/general.type';

sgs.init('preview', (name: string) => {
    require(`./extensions/${name}/index`);
});

if (sgs.side !== 'preview') {
    for (const pkg of extensions) {
        const name = pkg.split('@')[0];
        sgs.loadPackage(name);
        sgs.extensions.push(pkg);
    }
    //处理额外武将
    sgs.packages.forEach((v) => {
        v.generals.forEach((g, i) => {
            if (typeof g === 'string') {
                v.generals[i] = sgs.generals.get(g);
            }
        });
        lodash.remove(v.generals, (g) => !g);
        const extra: GeneralData[] = [];
        v.otherGenerals.forEach((g) => {
            const general = sgs.generals.get(g);
            if (
                general &&
                !extra.includes(general) &&
                !v.generals.includes(general)
            ) {
                extra.push(general);
            }
        });
        v.addGenerals(extra);
    });
    // console.log(sgs.copywiths);
    //处理跨包扩展
    sgs.copywiths.forEach((v) => {
        if (v.type === 'skill') {
            const skill = sgs.getSkill(v.id);
            if (skill) {
                const data = sgs.copy(skill, v.new_data);
                sgs.Skill(data);
            }
        }
    });
}

connectToDatabase()
    .catch((err) => {
        console.error('Database connection failed', err);
        process.exit(1);
    })
    .then(() => {
        start();
    });

async function start() {
    const userService = new UserService();
    const banService = new BanService();
    const userManager = UserManager.inst;
    // const transport = new uWebSocketsTransport(
    //     {
    //         /* transport options */
    //     },
    //     {
    //         /* ssl options */
    //     }
    // );
    // const app = transport['expressApp'];
    const app = express();
    if (process.env.SANDBOX_PORT) {
        // 独立检出使用仓库内的启动器，原双版本沙盒仍使用外层资源。
        const web = process.env.KELE_STANDALONE === '1'
            ? require('../../runtime/web.cjs')
            : require('../../../runtime/web.cjs');
        web(app, express);
    }
    const port = 12699;

    const allowedOrigin = [
        'http://192.168.0.105:18090',
        'http://192.168.0.105:8000',
        'http://resgs.com/',
        'http://resgs.com/game/',
        'http://resgs.com',
        'http://resgs.com/game',
    ];

    app.use(
        cors({
            origin: allowedOrigin,
            methods: [
                'GET',
                'HEAD',
                'PUT',
                'PATCH',
                'POST',
                'DELETE',
                'OPTIONS',
            ], // 必须包含 OPTIONS
            allowedHeaders: ['Content-Type', 'x-user-name', 'x-user-token'], // 允许的请求头
            credentials: true,
        })
    );
    app.use(bodyParser.json());

    app.use('/auth', createAuthRouter(userService, userManager));
    app.use('/admin', createAdminRouter(userService, banService, userManager));
    app.use('/app', createAppRouter(userService, userManager));

    const gameServer = new Server({
        transport: new WebSocketTransport({
            server: createServer(app),
        }),
    });

    gameServer.define('lobby', CustomLobbyRoom);
    gameServer.define('game', GameRoom).enableRealtimeListing();

    app.use('/rooms', monitor());
    app.use('/playground', playground());

    gameServer.listen(port);
    console.log(`Server is listening on port ${port}`);

    gameServer.onShutdown(() => {
        console.log(`Server is Closed`);
    });

    //定时任务
    await setupBanCleanup(banService);
    await setupUserCleanup(userManager);
}
