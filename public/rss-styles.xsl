<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:atom="http://www.w3.org/2005/Atom">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width,initial-scale=1"/>
        <title><xsl:value-of select="/rss/channel/title"/> — feed</title>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="crossorigin"/>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,700&amp;family=Schibsted+Grotesk:wght@400..800&amp;display=swap"/>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg"/>
        <style>
          *,*::before,*::after{box-sizing:border-box}
          body{margin:0;background:#0C100E;color:#F2F6F3;
            font-family:"Schibsted Grotesk",system-ui,sans-serif;line-height:1.55}
          a{color:inherit}
          .wrap{max-width:780px;margin-inline:auto;padding:46px 22px 90px}
          .mark{font-family:"Fraunces",Georgia,serif;font-weight:700;font-size:26px;
            letter-spacing:-.03em;text-decoration:none;display:inline-block}
          .mark em{color:#3DDC9B;font-style:italic}
          h1{font-family:"Fraunces",Georgia,serif;font-weight:700;font-size:clamp(28px,4.4vw,42px);
            letter-spacing:-.03em;line-height:1.08;margin:28px 0 14px}
          .lede{color:#93A49B;font-size:16px;margin:0 0 26px;max-width:62ch}
          .note{border:1px solid rgba(242,246,243,.12);background:#141A17;padding:18px 20px;
            border-radius:12px;margin:0 0 34px}
          .note p{margin:0 0 9px;font-size:14.5px;color:#C7D6CE}
          .note p:last-child{margin:0}
          .note b{color:#3DDC9B}
          .btns{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 38px}
          .btn{padding:12px 20px;border-radius:999px;text-decoration:none;font-size:14px;font-weight:650}
          .btn--solid{background:#3DDC9B;color:#04140D}
          .btn--line{border:1px solid rgba(242,246,243,.18)}
          h2{font-family:"Fraunces",Georgia,serif;font-size:19px;font-weight:700;
            letter-spacing:-.02em;margin:0 0 4px}
          h2 a{text-decoration:none}
          h2 a:hover{color:#3DDC9B}
          li{list-style:none;padding:20px 0;border-top:1px solid rgba(242,246,243,.1)}
          ul{margin:0;padding:0}
          .date{color:#6F8378;font-size:12px;letter-spacing:.03em}
          .desc{color:#93A49B;font-size:14.5px;margin:7px 0 0}
          .foot{margin-top:44px;padding-top:22px;border-top:1px solid rgba(242,246,243,.1);
            color:#6F8378;font-size:13px}
        </style>
      </head>
      <body>
        <div class="wrap">
          <a class="mark" href="/">The Crux<em>.</em></a>
          <h1><xsl:value-of select="/rss/channel/title"/> — RSS feed</h1>
          <p class="lede"><xsl:value-of select="/rss/channel/description"/></p>

          <div class="note">
            <p><b>This page is a feed, not an article.</b> Copy the address from your browser's
               address bar into any reader — Feedly, Inoreader, NetNewsWire, Reeder — and new
               posts arrive there automatically.</p>
            <p>If you would rather just read on the site, the links below go straight to each piece.</p>
          </div>

          <div class="btns">
            <a class="btn btn--solid" href="/articles/">Read The Crux Brief</a>
            <a class="btn btn--line" href="/lifestyle/">Read the blogs</a>
            <a class="btn btn--line" href="/">Home</a>
          </div>

          <ul>
            <xsl:for-each select="/rss/channel/item">
              <li>
                <span class="date"><xsl:value-of select="pubDate"/></span>
                <h2><a href="{link}"><xsl:value-of select="title"/></a></h2>
                <p class="desc"><xsl:value-of select="description"/></p>
              </li>
            </xsl:for-each>
          </ul>

          <p class="foot">© The Crux Co · <a href="/">thecruxco.com</a></p>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
