// pages/recite/recite.js
Page({
  data: {
    statusBarHeight: 20,
    currentNav: 0,
    navItems: [
      { id: 'golden', name: '金话筒', icon: '🏆', bgColor: '#FDFCE8' },
      { id: 'reading', name: '全民悦读', icon: '📚', bgColor: '#E8E0F0' },
      { id: 'review', name: '名家点评', icon: '✨', bgColor: '#F5F2E8' },
      { id: 'course', name: '课文古诗', icon: '📓', bgColor: '#E8F2E8' }
    ],
    rankList: [
      { id: 1, name: '朗诵达人小王', score: 9.8, workCount: 328 },
      { id: 2, name: '诗意人生', score: 9.6, workCount: 256 },
      { id: 3, name: '晨读姐姐', score: 9.5, workCount: 201 },
      { id: 4, name: '朗诵爱好者', score: 9.3, workCount: 189 },
      { id: 5, name: '诗词少年', score: 9.1, workCount: 156 }
    ],
    commendList: [
      {
        id: 1,
        title: '如何用声音表达情感',
        desc: '名师讲解朗诵技巧，从气息到共鸣...',
        playCount: '5.2万',
        rating: 4.9,
        icon: '🎤',
        thumbBg: '#FDFCE8'
      },
      {
        id: 2,
        title: '少儿朗诵入门课',
        desc: '适合6-12岁，培养语感和表达能力...',
        playCount: '3.1万',
        rating: 4.8,
        icon: '📚',
        thumbBg: '#E8E0F0'
      }
    ]
  },

  onLoad() {
    this.getStatusBarHeight()
  },

  onShow() {
    // 更新Tab栏选中状态
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 1
      })
    }
  },

  // 获取状态栏高度
  getStatusBarHeight() {
    try {
      const res = wx.getSystemInfoSync()
      this.setData({
        statusBarHeight: res.statusBarHeight || 20
      })
    } catch (e) {
      console.error('获取系统信息失败', e)
    }
  },

  // 导航项点击
  onNavItemTap(e) {
    const index = e.currentTarget.dataset.index
    this.setData({
      currentNav: index
    })
    
    const item = this.data.navItems[index]
    wx.showToast({
      title: `切换到${item.name}`,
      icon: 'none'
    })
  },

  // 查看完整榜单
  viewFullRanking() {
    wx.navigateTo({
      url: '/pages/ranking/ranking'
    })
  },

  // 查看更多推荐
  viewMoreRecites() {
    wx.navigateTo({
      url: '/pages/recite-list/recite-list'
    })
  },

  // 点击排行榜项
  onRankTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/user-detail/user-detail?id=${id}`
    })
  },

  // 点击推荐项
  onReciteTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/course-detail/course-detail?id=${id}`
    })
  }
})
