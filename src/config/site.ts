// 网站公共配置：需要更换 WhatsApp 号码时，只修改下面这一处即可。
export const siteConfig = {
  whatsappNumber: "8615116130656",
  whatsappMessage: "Hello, I would like to ask about planning a trip to Xi'an.",
};

export const whatsappUrl =
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`;