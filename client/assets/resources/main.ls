{
  "_$ver": 1,
  "_$id": "q3bgp1n9",
  "_$runtime": "res://7f02f48b-4889-4dc2-8c72-41adfe1ade57",
  "_$type": "Scene",
  "left": 0,
  "right": 0,
  "top": 0,
  "bottom": 0,
  "name": "main",
  "width": 1920,
  "height": 1080,
  "mouseThrough": true,
  "_$comp": [
    {
      "_$type": "186815b3-52b6-46ef-b873-9f65b105248d",
      "scriptPath": "../src/Main.ts"
    }
  ],
  "_$child": [
    {
      "_$id": "gf4w1lbo",
      "_$var": true,
      "_$type": "GWidget",
      "name": "game",
      "width": 1920,
      "height": 1080,
      "relations": [
        {
          "_$type": "Relation",
          "data": [
            1,
            0,
            2,
            0
          ]
        }
      ],
      "_$child": [
        {
          "_$id": "i4ggdatw",
          "_$var": true,
          "_$type": "GWidget",
          "name": "pool",
          "width": 1920,
          "height": 1080,
          "visible": false,
          "relations": [
            {
              "_$type": "Relation",
              "data": [
                6,
                0,
                13,
                0
              ]
            }
          ]
        },
        {
          "_$id": "eyg1c5h4",
          "_$var": true,
          "_$type": "GWidget",
          "name": "layers",
          "width": 1920,
          "height": 1080,
          "mouseThrough": true,
          "drawCallOptimize": true,
          "relations": [
            {
              "_$type": "Relation",
              "data": [
                6,
                0,
                13,
                0
              ]
            }
          ]
        },
        {
          "_$id": "gv43hp53",
          "_$var": true,
          "_$type": "GWidget",
          "name": "windows",
          "width": 1920,
          "height": 1080,
          "visible": false,
          "_$child": [
            {
              "_$id": "xuxoxl2g",
              "_$prefab": "3a8a874a-67cd-49e4-9f4c-28b3aca74748",
              "_$var": true,
              "name": "generals_dialog",
              "active": true,
              "x": 552,
              "y": 382,
              "visible": true
            },
            {
              "_$id": "mn0d93su",
              "_$prefab": "34e9339a-08e6-47f7-9ffa-0c6dcb322d33",
              "_$var": true,
              "name": "cards_dialog",
              "active": true,
              "x": 552,
              "y": 384,
              "visible": true
            },
            {
              "_$id": "9mgup4w7",
              "_$prefab": "b921e4cd-49d4-4c6d-ae0c-5aa0631e1914",
              "_$var": true,
              "name": "general_dialog",
              "active": true,
              "x": 378,
              "y": 296,
              "visible": true
            },
            {
              "_$id": "vnpgqbm2",
              "_$var": true,
              "_$type": "GWidget",
              "name": "prompt",
              "x": 710,
              "y": 397,
              "width": 500,
              "height": 286,
              "visible": false,
              "_$child": [
                {
                  "_$id": "zrqri83j",
                  "_$type": "GImage",
                  "name": "bg",
                  "width": 500,
                  "height": 286,
                  "src": "res://8d07c836-a981-4af7-8ea1-1fbad99880d2",
                  "autoSize": false
                },
                {
                  "_$id": "g5pyhi44",
                  "_$var": true,
                  "_$type": "GTextField",
                  "name": "prompt_title",
                  "width": 500,
                  "height": 212,
                  "mouseThrough": true,
                  "relations": [
                    {
                      "_$type": "Relation",
                      "data": [
                        1,
                        0,
                        10,
                        0
                      ]
                    }
                  ],
                  "text": "游戏设置",
                  "font": "res://d90effa0-fe20-4203-b0d9-705db9aa4921",
                  "fontSize": 30,
                  "color": "#FFFFFF",
                  "ubb": true,
                  "templateVars": true,
                  "align": "center",
                  "valign": "middle"
                },
                {
                  "_$id": "t13r6il4",
                  "_$prefab": "1dd1b68b-7014-4f25-b642-e20a3cbb4713",
                  "_$var": true,
                  "name": "prompt_confirm",
                  "active": true,
                  "x": 103,
                  "y": 221,
                  "visible": true,
                  "width": 91,
                  "height": 54,
                  "title": "确定",
                  "titleFontSize": 30
                },
                {
                  "_$id": "pt3xugpk",
                  "_$prefab": "1dd1b68b-7014-4f25-b642-e20a3cbb4713",
                  "_$var": true,
                  "name": "prompt_cancle",
                  "active": true,
                  "x": 309,
                  "y": 221,
                  "visible": true,
                  "width": 91,
                  "height": 54,
                  "title": "取消",
                  "titleFontSize": 30
                }
              ]
            },
            {
              "_$id": "0tctu54p",
              "_$var": true,
              "_$type": "GTextField",
              "name": "text_popup",
              "x": 1375,
              "y": 1,
              "width": 529,
              "height": 145,
              "background": {
                "_$type": "Draw9GridTextureCmd",
                "texture": {
                  "_$uuid": "efd88f85-6c10-4da2-976c-7cec59c23187",
                  "_$type": "Texture"
                }
              },
              "text": "鏖战模式：来自于身份线下王者之战。当对局时间达到30分钟的新一回合开始时，所有的【桃】均视为【酒】；当对局时间达到50分钟时的新一回合开始时，每名角色的回合结束后，扣减1点体力（不触发技能）",
              "font": "res://d90effa0-fe20-4203-b0d9-705db9aa4921",
              "fontSize": 25,
              "color": "#ffffff",
              "fitContent": 2,
              "ubb": true,
              "wordWrap": true,
              "padding": [
                5,
                2,
                2,
                2
              ]
            },
            {
              "_$id": "thxdgn60",
              "_$var": true,
              "_$type": "GTextInput",
              "name": "inputpassword",
              "x": 852,
              "y": 532,
              "width": 248,
              "height": 48,
              "_mouseState": 2,
              "text": "",
              "font": "res://4815de03-74c4-4d1e-8276-0c6d2a3cd1f6",
              "fontSize": 35,
              "color": "#FFFFFF",
              "valign": "middle",
              "prompt": "输入密码",
              "promptColor": "#A9A9A9",
              "_$child": [
                {
                  "_$id": "g2slwekl",
                  "_$type": "GImage",
                  "name": "img",
                  "width": 358,
                  "height": 48,
                  "src": "res://efd88f85-6c10-4da2-976c-7cec59c23187",
                  "autoSize": false
                },
                {
                  "_$id": "8js80wq7",
                  "_$prefab": "ceb9e840-7bc0-4391-b135-62a0353dc1b5",
                  "_$var": true,
                  "name": "btn_password_confirm",
                  "active": true,
                  "x": 256,
                  "y": -1,
                  "visible": true,
                  "width": 103,
                  "height": 55,
                  "title": " 进入 ",
                  "_$child": [
                    {
                      "_$override": "x9lkyehy",
                      "fontSize": 25
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "_$id": "5v595pua",
          "_$var": true,
          "_$type": "GWidget",
          "name": "model",
          "width": 1920,
          "height": 1080,
          "relations": [
            {
              "_$type": "Relation",
              "data": [
                6,
                0,
                13,
                0
              ]
            }
          ],
          "_$child": [
            {
              "_$id": "438nxy6f",
              "_$prefab": "e82be42b-85ee-4624-a8cd-d885ec6a9eec",
              "_$var": true,
              "name": "loading",
              "active": true,
              "x": 0,
              "y": 0,
              "visible": false
            }
          ]
        },
        {
          "_$id": "qx51qs8v",
          "_$var": true,
          "_$type": "GWidget",
          "name": "tips",
          "width": 1920,
          "height": 1080,
          "mouseThrough": true,
          "relations": [
            {
              "_$type": "Relation",
              "data": [
                6,
                0,
                13,
                0
              ]
            }
          ]
        }
      ]
    }
  ]
}