// 云函数入口函数
const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

exports.main = async (event, context) => {
  // 获取用户的 openId
  const { OPENID, APPID } = cloud.getWXContext()
  
  return {
    openId: OPENID,
    appId: APPID
  }
}
