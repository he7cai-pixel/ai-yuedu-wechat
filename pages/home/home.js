// pages/home/home.js
Page({
  data: {
    statusBarHeight: 20,
    // Banner数据（硬编码，变化不大）
    banners: [
      {
        id: 1,
        title: '爱朗诵吧',
        desc: '用声音传递文字的力量',
        bgColor: 'linear-gradient(135deg, #3D6B4A, #5B8C6A)'
      },
      {
        id: 2,
        title: '现代诗歌',
        desc: '用声音描绘文字的温度',
        bgColor: 'linear-gradient(135deg, #8C7A5C, #3D6B4A)'
      },
      {
        id: 3,
        title: '古典诗词',
        desc: '传承千年文化底蕴',
        bgColor: 'linear-gradient(135deg, #5B8C6A, #8C7A5C)'
      }
    ],
    navItems: [
      { id: 'reader', name: '领读者', icon: '🎤', bgColor: '#E8F2E8' },
      { id: 'square', name: '广场', icon: '📢', bgColor: '#E8F2E8' },
      { id: 'poems', name: '诗词精选', icon: '📖', bgColor: '#F5F2E8' },
      { id: 'course', name: '名师课堂', icon: '📚', bgColor: '#E8F2E8' }
    ],
    // 领读者数据
    readers: [],
    // 诗词数据
    poems: [],
    // 热门作品数据
    hotWorks: []
  },

  onLoad() {
    this.getStatusBarHeight()
    this.loadData()
  },

  onShow() {
    // 更新Tab栏选中状态
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 0
      })
    }
  },

  // 加载所有数据
  loadData() {
    this.loadReaders()
    this.loadPoems()
    this.loadHotWorks()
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

  // 加载领读者数据
  loadReaders() {
    const db = wx.cloud.database()
    
    db.collection('users')
      .where({
        role: 'expert'
      })
      .limit(10)
      .get({
        success: (res) => {
          if (res.data.length > 0) {
            this.setData({
              readers: res.data.map(user => ({
                id: user._id,
                name: user.nickName || '匿名用户',
                desc: user.role === 'expert' ? '朗诵专家' : '朗诵爱好者',
                avatarUrl: user.avatarUrl || ''
              }))
            })
          } else {
            // 没有专家用户，加载普通用户（按作品数排序）
            this.loadUsersByWorks()
          }
        },
        fail: (err) => {
          console.error('加载领读者失败', err)
          this.useDefaultReaders()
        }
      })
  },

  // 加载普通用户（按作品数排序）
  loadUsersByWorks() {
    const db = wx.cloud.database()
    
    db.collection('users')
      .limit(10)
      .get({
        success: (res) => {
          if (res.data.length > 0) {
            this.setData({
              readers: res.data.map(user => ({
                id: user._id,
                name: user.nickName || '匿名用户',
                desc: '朗诵爱好者',
                avatarUrl: user.avatarUrl || ''
              }))
            })
          } else {
            this.useDefaultReaders()
          }
        },
        fail: (err) => {
          console.error('加载用户失败', err)
          this.useDefaultReaders()
        }
      })
  },

  // 使用默认领读者数据
  useDefaultReaders() {
    this.setData({
      readers: [
        { id: 1, name: '张老师', desc: '朗诵艺术家', avatarUrl: '' },
        { id: 2, name: '李老师', desc: '播音导师', avatarUrl: '' },
        { id: 3, name: '王阿姨', desc: '社区之星', avatarUrl: '' },
        { id: 4, name: '陈同学', desc: '少年组冠军', avatarUrl: '' }
      ]
    })
  },

  // 加载诗词数据
  loadPoems() {
    const db = wx.cloud.database()
    
    db.collection('poems')
      .limit(10)
      .get({
        success: (res) => {
          if (res.data.length > 0) {
            this.setData({
              poems: res.data.map(poem => ({
                id: poem._id,
                title: poem.title,
                author: poem.author,
                content: poem.content.substring(0, 50) + '...',
                playCount: poem.playCount || 0,
                likeCount: poem.likeCount || 0,
                thumbBg: '#E8F2E8'
              }))
            })
          } else {
            this.useDefaultPoems()
          }
        },
        fail: (err) => {
          console.error('加载诗词失败', err)
          this.useDefaultPoems()
        }
      })
  },

  // 使用默认诗词数据
  useDefaultPoems() {
    this.setData({
      poems: [
        {
          id: 1,
          title: '《将进酒》',
          author: '李白',
          content: '君不见黄河之水天上来，奔流到海不复回...',
          playCount: '2.3万',
          likeCount: '1800',
          thumbBg: '#E8F2E8'
        },
        {
          id: 2,
          title: '《水调歌头》',
          author: '苏轼',
          content: '明月几时有，把酒问青天...',
          playCount: '1.8万',
          likeCount: '1200',
          thumbBg: '#F5F2E8'
        },
        {
          id: 3,
          title: '《春江花月夜》',
          author: '张若虚',
          content: '春江潮水连海平，海上明月共潮生...',
          playCount: '9600',
          likeCount: '860',
          thumbBg: '#E8F2E8'
        }
      ]
    })
  },

  // 加载热门作品
  loadHotWorks() {
    const db = wx.cloud.database()
    
    db.collection('works')
      .orderBy('playCount', 'desc')
      .limit(10)
      .get({
        success: (res) => {
          if (res.data.length > 0) {
            this.setData({
              hotWorks: res.data.map(work => ({
                id: work._id,
                title: work.title,
                playCount: work.playCount || 0,
                likeCount: work.likeCount || 0
              }))
            })
          } else {
            this.useDefaultHotWorks()
          }
        },
        fail: (err) => {
          console.error('加载热门作品失败', err)
          this.useDefaultHotWorks()
        }
      })
  },

  // 使用默认热门作品数据
  useDefaultHotWorks() {
    this.setData({
      hotWorks: []
    })
  },

  // 搜索输入
  onSearchInput(e) {
    this.setData({
      searchValue: e.detail.value
    })
  },

  // 搜索确认
  onSearch(e) {
    const value = e.detail.value
    if (!value.trim()) {
      wx.showToast({
        title: '请输入搜索内容',
        icon: 'none'
      })
      return
    }
    
    wx.navigateTo({
      url: `/pages/search/search?keyword=${value}`
    })
  },

  // 导航项点击
  onNavItemTap(e) {
    const id = e.currentTarget.dataset.id
    
    // 根据id跳转到对应页面
    const pageMap = {
      'reader': '/pages/reader-list/reader-list',
      'square': '/pages/square/square',
      'poems': '/pages/poem-list/poem-list',
      'course': '/pages/course-list/course-list'
    }
    
    if (pageMap[id]) {
      wx.navigateTo({
        url: pageMap[id]
      })
    }
  },

  // 查看全部领读者
  viewAllReaders() {
    wx.navigateTo({
      url: '/pages/reader-list/reader-list'
    })
  },

  // 查看更多诗词
  viewMorePoems() {
    wx.navigateTo({
      url: '/pages/poem-list/poem-list'
    })
  },

  // 点击领读者
  onReaderTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/reader-detail/reader-detail?id=${id}`
    })
  },

  // 点击诗词
  onPoemTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/poem-detail/poem-detail?id=${id}`
    })
  },

  // 点击热门作品
  onWorkTap(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/work-detail/work-detail?id=${id}`
    })
  }
})
