// custom-tab-bar/index.js
Component({
  data: {
    selected: 0
  },

  methods: {
    switchTab(e) {
      const index = e.currentTarget.dataset.index
      const path = e.currentTarget.dataset.path
      
      wx.switchTab({
        url: path
      })
    }
  }
})
