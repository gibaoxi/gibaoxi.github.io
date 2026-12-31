// 链接数据 - 按照分类整理
const linkData = [
  {
    title: '国内',
    links: [
      {
        name: '遥控器',
        url: 'http://192.168.0.104:9978/'
      },
      {
        name: '测速',
        url: 'https://www.speedtest.net/'
      },
      {
        name: 'csdn',
        url: 'https://www.csdn.net/'
      },
      {
        name: 'gitee',
        url: 'https://gitee.com/'
      },
      {
        name: 'QQ邮箱',
        url: 'https://mail.qq.com/'
      },
      {
        name: '微博',
        url: 'https://weibo.com/'
      },
      {
        name: 'IP',
        url: 'https://ip.sb/'
      },
      {
        name: 'DNS',
        url: 'https://ipchaxun.com/'
      },
      {
        name: '搜图神器',
        url: 'http://www.soutushenqi.com/home'
      },
      {
        name: 'b站',
        url: 'https://www.bilibili.com/'
      },
      {
        name: 'DS',
        url: 'https://chat.deepseek.com/'
      },
      {
        name: '王者荣耀',
        url: 'https://pvp.qq.com/'
      },
      {
        name: '东坡下载',
        url: 'http://www.uzzf.com/'
      },
      {
        name: '百度网盘',
        url: 'https://pan.baidu.com/disk/main?from=oldversion'
      },
      {
        name: '蓝奏云',
        url: 'https://up.woozooo.com/'
      },
      {
        name: '坚果云',
        url: 'https://www.jianguoyun.com/'
      },
      {
        name: '油猴',
        url: 'https://www.tampermonkey.net/scripts.php#gf'
      },
      {
        name: '迅雷云',
        url: 'https://pan.xunlei.com/?path=%2F'
      },
      {
        name: '千问',
        url: 'https://tongyi.aliyun.com/qianwen'
      },
      {
        name: '文心',
        url: 'https://yiyan.baidu.com/'
      },
      {
        name: '拼多多',
        url: 'https://mobile.yangkeduo.com/'
      },
      {
        name: 'kimi',
        url: 'https://www.kimi.com/'
      },
      {
        name: '豆包',
        url: 'https://www.doubao.com/chat/'
      }
    ]
  },
  {
    title: '国外',
    links: [
      {
        name: 'claw',
        url: 'https://ap-southeast-1.run.claw.cloud/signin'
      },
      {
        name: 'digital',
        url: 'https://dash.domain.digitalplat.org/auth/login'
      },
      {
        name: 'groq',
        url: 'https://groq.com/'
      },
      {
        name: 'grok',
        url: 'https://grok.com/'
      },
      {
        name: 'huggingface',
        url: 'https://huggingface.co/chat/conversation/65d998e91f26106dad5ee807'
      },
      {
        name: 'Zlib',
        url: 'https://z-lib.hk/s/?languages%5B%5D=chinese&extensions%5B%5D=EPUB'
      },
      {
        name: 'gemini',
        url: 'https://gemini.google.com/'
      },
      {
        name: 'gist',
        url: 'https://gist.github.com/'
      },
      {
        name: '小黄云',
        url: 'https://dash.cloudflare.com/'
      },
      {
        name: '油管',
        url: 'https://www.youtube.com/'
      },
      {
        name: 'OpenAI',
        url: 'https://chat.openai.com/#'
      },
      {
        name: 'codesand',
        url: 'https://codesandbox.io/dashboard'
      },
      {
        name: 'back4',
        url: 'https://containers.back4app.com/apps'
      },
      {
        name: 'koyeb',
        url: 'https://app.koyeb.com/apps/f4c6ef50-634f-460f-805b-69d585079dbc/services/1b667435-a8fd-4d1d-aa7e-612916930274'
      },
      {
        name: 'render',
        url: 'https://dashboard.render.com/'
      },
      {
        name: '编程',
        url: 'https://www.runoob.com/w3cnote/python-pip-install-usage.html'
      },
      {
        name: 'stackryze',
        url: 'https://domain.stackryze.com/my-domains'
      },
      {
        name: 'discord',
        url: 'https://discord.com/'
      },
      {
        name: 'gmail',
        url: 'https://mail.google.com/mail/mu/mp/755/#tl/priority/%5Esmartlabel_personal'
      },
      {
        name: 'serv00',
        url: 'https://www.serv00.com/offer/create_new_account'
      },
      {
        name: 'dnshe',
        url: 'https://my.dnshe.com/index.php?m=domain_hub'
      },
      {
        name: 'TG',
        url: 'https://web.telegram.org/k/'
      },
      {
        name: 'Twitter',
        url: 'https://www.twitter.com/'
      },
      {
        name: 'instagram',
        url: 'https://www.instagram.com'
      },
      {
        name: 'Facebook',
        url: 'https://www.facebook.com/'
      },
      {
        name: 'vercel',
        url: 'https://vercel.com'
      },
      {
        name: 'claude',
        url: 'https://claude.ai/new'
      },
      {
        name: '谷歌',
        url: 'https://www.google.com.hk'
      },
      {
        name: 'freec',
        url: 'https://freecloud.ltd/server/purchase_lxc'
      },
      {
        name: 'wispbyteEU',
        url: 'https://wispbyte.com/client/servers/e7a35a96/console'
      },
      {
        name: 'lunesUS',
        url: 'https://betadash.lunes.host/'
      },
      {
        name: 'fofa',
        url: 'https://fofa.info/f_login'
      },
      {
        name: 'wasmer',
        url: 'https://wasmer.io/gibaoxi?tab=apps'
      },
      {
        name: 'sealos',
        url: 'https://usw-1.sealos.io/'
      },
      {
        name: '临时',
        url: 'https://10minutemail.com/'
      },
      {
        name: 'Pixiv',
        url: 'https://www.pixiv.net/discovery'
      },
      {
        name: 'bhostFL',
        url: 'https://bot-hosting.net/dash/deployments/aee3d1f6-c555-489b-b7a5-9c7763d6604a'
      },
      {
        name: 'prisma',
        url: 'https://console.prisma.io/fz4gbcgd5uo0ge7zejrq91d6/dashboard'
      },
      {
        name: 'hshipDE',
        url: 'https://panel.host-ship.com/server/2defb33d'
      },
      {
        name: 'katabFR',
        url: 'https://control.katabump.com/server/2bedeedd'
      },
      {
        name: 'altare',
        url: 'https://console.altare.gg/apps'
      },
      {
        name: 'abastan',
        url: 'https://dashboard.abasthan.com'
      },
      {
        name: 'cloady',
        url: 'https://cloady.com/w/gibaoxi/uk1/production/a/yxfd'
      },
      {
        name: 'freedns',
        url: 'https://freedns.my/account/upgrade.php'
      },
      {
        name: 'cloudns',
        url: 'https://www.cloudns.net/main/'
      },
      {
        name: 'orihostDE',
        url: 'https://panel.orihost.com/server/f904afd1'
      },
      {
        name: 'scloudDE',
        url: 'https://dash.serverix.cloud/server/43ddaa34'
      }
    ]
  },
  {
    title: '工具',
    links: [
      {
        name: '图片转文字',
        url: 'https://ocr.wdku.net/'
      },
      {
        name: '课本',
        url: 'http://zj.xdf.cn/kecheng/202002/248571701.html'
      },
      {
        name: '二维码',
        url: ''
      },
      {
        name: 'ai图',
        url: 'https://pixai.art/'
      },
      {
        name: '百度加速',
        url: 'http://94speed.com/'
      },
      {
        name: '订阅转换',
        url: 'https://suburl.v1.mk/'
      },
      {
        name: '搜学吧',
        url: 'http://www.souxue8.com/'
      },
      {
        name: '解密工具',
        url: 'https://www.sojson.com/encrypt/'
      },
      {
        name: '扩展',
        url: 'https://chromewebstore.google.com/search/VPN?hl=zh-CN&_category=extensions'
      },
      {
        name: 'ftp',
        url: 'https://www.net2ftp.com/#'
      },
      {
        name: '路由器',
        url: 'http://192.168.0.1/'
      },
      {
        name: '光猫',
        url: 'http://192.168.1.1/'
      },
      {
        name: 'alist',
        url: 'http://alist.gibaoxi.cc.cd:8080/'
      },
      {
        name: '懒人工具',
        url: 'https://www.lanren-tools.com'
      }
    ]
  }
];

/**
 * 生成链接列表的函数
 * 根据 linkData 数据动态创建链接区域
 */
function generateLinkSections() {
  const mainContent = document.querySelector('.main-content');

  // 遍历每个分类区域
  linkData.forEach(section => {
    // 如果有标题，添加标题元素
    if (section.title) {
      const title = document.createElement('h3');
      title.className = 'link-section-title';
      title.textContent = section.title;
      mainContent.appendChild(title);
    }

    // 创建链接区域容器
    const sectionDiv = document.createElement('div');
    sectionDiv.className = 'link-section';

    // 创建链接列表容器
    const linkList = document.createElement('div');
    linkList.className = 'link-list';

    // 遍历当前分类下的所有链接
    section.links.forEach(link => {
      const linkDiv = document.createElement('div');
      linkDiv.className = 'link';

      const linkElement = document.createElement('a');
      linkElement.href = link.url;
      linkElement.textContent = link.name;
      linkElement.target = '_blank';

      linkDiv.appendChild(linkElement);
      linkList.appendChild(linkDiv);
    });

    sectionDiv.appendChild(linkList);
    mainContent.appendChild(sectionDiv);
  });

  // 添加页脚
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = '<span class="site-footer-credits"><a href="https://github.com/gibaoxi/gibaoxi.github.io">代码</a></span>';
  mainContent.appendChild(footer);
}

// 页面加载完成后执行生成链接函数
document.addEventListener('DOMContentLoaded', generateLinkSections);
