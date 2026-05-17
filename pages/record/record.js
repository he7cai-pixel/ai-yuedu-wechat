// pages/record/record.js
const recorderManager = wx.getRecorderManager()
const innerAudioContext = wx.createInnerAudioContext()
innerAudioContext.obeyMuteSwitch = false

Page({
  data: {
    // 当前选择的诗词
    currentPoem: null,
    // 伴奏列表
    accompaniments: [
      { id: 1, name: '古风音乐1', url: 'https://example.com/music1.mp3' },
      { id: 2, name: '古风音乐2', url: 'https://example.com/music2.mp3' },
      { id: 3, name: '钢琴曲', url: 'https://example.com/music3.mp3' }
    ],
    currentAccompaniment: -1,
    // 录音状态
    isRecording: false,
    isPlaying: false,
    hasRecorded: false,
    duration: 0,
    durationText: '00:00',
    // 波形数据
    waveformData: [],
    // 录音文件路径
    recordFilePath: '',
    // 作品信息
    workTitle: '',
    workDesc: '',
    // 上传状态
    isUploading: false
  },

  onLoad() {
    this.initRecorder()
    this.initAudioPlayer()
  },

  onUnload() {
    this.stopRecord()
    this.stopPlay()
  },

  // 初始化录音器
  initRecorder() {
    recorderManager.onStart(() => {
      console.log('录音开始')
      this.setData({
        isRecording: true,
        duration: 0,
        hasRecorded: false
      })
      this.startDurationTimer()
    })

    recorderManager.onStop((res) => {
      console.log('录音结束', res)
      this.setData({
        isRecording: false,
        hasRecorded: true,
        recordFilePath: res.tempFilePath,
        duration: Math.ceil(res.duration / 1000)
      })
      this.stopDurationTimer()
      this.generateWaveformData()
    })

    recorderManager.onError((err) => {
      console.error('录音错误', err)
      wx.showToast({
        title: '录音失败',
        icon: 'none'
      })
      this.setData({
        isRecording: false
      })
      this.stopDurationTimer()
    })
  },

  // 初始化音频播放器
  initAudioPlayer() {
    innerAudioContext.onPlay(() => {
      console.log('开始播放')
      this.setData({
        isPlaying: true
      })
    })

    innerAudioContext.onPause(() => {
      console.log('暂停播放')
      this.setData({
        isPlaying: false
      })
    })

    innerAudioContext.onStop(() => {
      console.log('停止播放')
      this.setData({
        isPlaying: false
      })
    })

    innerAudioContext.onEnded(() => {
      console.log('播放结束')
      this.setData({
        isPlaying: false
      })
    })

    innerAudioContext.onError((err) => {
      console.error('播放错误', err)
      wx.showToast({
        title: '播放失败',
        icon: 'none'
      })
      this.setData({
        isPlaying: false
      })
    })
  },

  // 开始录音
  onStartRecord() {
    // 请求录音权限
    wx.authorize({
      scope: 'scope.record',
      success: () => {
        recorderManager.start({
          duration: 600000, // 最长10分钟
          sampleRate: 44100,
          numberOfChannels: 1,
          encodeBitRate: 192000,
          format: 'mp3'
        })
      },
      fail: () => {
        wx.showModal({
          title: '提示',
          content: '需要录音权限才能录制朗诵，请在设置中开启权限',
          success: (res) => {
            if (res.confirm) {
              wx.openSetting()
            }
          }
        })
      }
    })
  },

  // 停止录音
  onStopRecord() {
    if (this.data.isRecording) {
      recorderManager.stop()
    }
  },

  // 开始计时
  startDurationTimer() {
    this._durationTimer = setInterval(() => {
      const duration = this.data.duration + 1
      this.setData({
        duration: duration,
        durationText: this.formatDuration(duration)
      })
      
      // 更新波形数据
      const waveformData = this.data.waveformData
      waveformData.push(Math.random() * 60 + 20)
      if (waveformData.length > 50) {
        waveformData.shift()
      }
      this.setData({
        waveformData: waveformData
      })
    }, 1000)
  },

  // 停止计时
  stopDurationTimer() {
    if (this._durationTimer) {
      clearInterval(this._durationTimer)
      this._durationTimer = null
    }
  },

  // 格式化时长
  formatDuration(seconds) {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  },

  // 生成波形数据
  generateWaveformData() {
    const data = []
    for (let i = 0; i < 30; i++) {
      data.push(Math.random() * 60 + 20)
    }
    this.setData({
      waveformData: data
    })
  },

  // 播放录音
  onPlay() {
    if (this.data.isPlaying) {
      this.stopPlay()
    } else {
      this.startPlay()
    }
  },

  // 开始播放
  startPlay() {
    if (!this.data.recordFilePath) {
      wx.showToast({
        title: '没有可播放的录音',
        icon: 'none'
      })
      return
    }

    innerAudioContext.src = this.data.recordFilePath
    innerAudioContext.play()
  },

  // 停止播放
  stopPlay() {
    innerAudioContext.stop()
    this.setData({
      isPlaying: false
    })
  },

  // 重新录制
  onRerecord() {
    wx.showModal({
      title: '提示',
      content: '确定要重新录制吗？当前录音将被删除',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            hasRecorded: false,
            isPlaying: false,
            duration: 0,
            durationText: '00:00',
            waveformData: [],
            recordFilePath: ''
          })
        }
      }
    })
  },

  // 选择诗词
  onSelectPoem() {
    wx.navigateTo({
      url: '/pages/poem-list/poem-list?select=true'
    })
  },

  // 选择伴奏
  onSelectAccompaniment(e) {
    const index = e.currentTarget.dataset.index
    this.setData({
      currentAccompaniment: index
    })
  },

  // 上传伴奏
  onUploadAccompaniment() {
    wx.chooseMessageFile({
      count: 1,
      type: 'file',
      extension: ['mp3', 'wav', 'm4a'],
      success: (res) => {
        const file = res.tempFiles[0]
        // 这里应该上传到云存储
        wx.showToast({
          title: '伴奏上传功能开发中',
          icon: 'none'
        })
      },
      fail: (err) => {
        console.error('选择文件失败', err)
      }
    })
  },

  // 输入作品标题
  onTitleInput(e) {
    this.setData({
      workTitle: e.detail.value
    })
  },

  // 输入作品描述
  onDescInput(e) {
    this.setData({
      workDesc: e.detail.value
    })
  },

  // 上传作品
  onUpload() {
    if (!this.data.workTitle.trim()) {
      wx.showToast({
        title: '请输入作品标题',
        icon: 'none'
      })
      return
    }

    if (!this.data.recordFilePath) {
      wx.showToast({
        title: '没有可上传的录音',
        icon: 'none'
      })
      return
    }

    this.setData({
      isUploading: true
    })

    // 1. 上传录音文件到云存储
    this.uploadRecordFile()
      .then((audioUrl) => {
        // 2. 上传作品信息到云数据库
        return this.uploadWorkInfo(audioUrl)
      })
      .then(() => {
        wx.showToast({
          title: '上传成功',
          icon: 'success'
        })
        
        setTimeout(() => {
          wx.navigateBack()
        }, 1500)
      })
      .catch((err) => {
        console.error('上传失败', err)
        wx.showToast({
          title: '上传失败',
          icon: 'none'
        })
      })
      .finally(() => {
        this.setData({
          isUploading: false
        })
      })
  },

  // 上传录音文件
  uploadRecordFile() {
    return new Promise((resolve, reject) => {
      const cloudPath = `works/${wx.getStorageSync('userId')}/${Date.now()}.mp3`
      
      wx.cloud.uploadFile({
        cloudPath: cloudPath,
        filePath: this.data.recordFilePath,
        success: (res) => {
          resolve(res.fileID)
        },
        fail: (err) => {
          reject(err)
        }
      })
    })
  },

  // 上传作品信息
  uploadWorkInfo(audioUrl) {
    return new Promise((resolve, reject) => {
      const db = wx.cloud.database()
      
      db.collection('works').add({
        data: {
          title: this.data.workTitle,
          desc: this.data.workDesc,
          audioUrl: audioUrl,
          poemId: this.data.currentPoem ? this.data.currentPoem._id : null,
          userId: wx.getStorageSync('userId'),
          duration: this.data.duration,
          playCount: 0,
          likeCount: 0,
          commentCount: 0,
          status: 'published',
          createTime: new Date()
        },
        success: (res) => {
          resolve(res._id)
        },
        fail: (err) => {
          reject(err)
        }
      })
    })
  },

  // 返回
  onBack() {
    wx.navigateBack()
  }
})
