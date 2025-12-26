<template>
  <view class="training-container">
    <!-- 1. 技能勋章墙与进度 -->
    <view class="skill-progress-card" @tap="handleProfileTap">
      <view class="header">
        <view class="user-info">
          <view class="avatar-placeholder">
            <uni-icons type="person-filled" size="30" color="#fff"></uni-icons>
          </view>
          <view class="meta">
            <text class="name">认证主播 ID: 8829</text>
            <text class="level">Lv.4 资深创作专家</text>
          </view>
        </view>
        <view class="score-circle">
          <text class="val">720</text>
          <text class="label">技能分</text>
        </view>
      </view>
      <view class="progress-bars">
        <view class="bar-item" v-for="(skill, index) in skillStats" :key="index" @tap.stop="handleSkillTap(skill)">
          <view class="bar-info">
            <text class="label">{{ skill.label }}</text>
            <text class="percent">{{ skill.percent }}%</text>
          </view>
          <view class="bar-bg">
            <view class="bar-fill" :style="{ width: skill.percent + '%', backgroundColor: skill.color }"></view>
          </view>
        </view>
      </view>
    </view>

    <!-- 2. 热门赛事：熊猫钓手系列 -->
    <view class="event-section">
      <view class="section-header">
        <text class="title">“熊猫钓手” 官方赛事</text>
        <text class="more" @tap="handleAllEvents">全部赛事 ></text>
      </view>
      <scroll-view class="event-scroll" scroll-x>
        <view class="event-card" v-for="(event, index) in events" :key="index" @tap="handleEventDetail(event)">
          <view class="event-img" :style="{ backgroundColor: event.color }">
            <view class="tag">{{ event.statusText }}</view>
            <uni-icons :type="event.status === 'active' ? 'fire-filled' : 'medal-filled'" size="40" color="rgba(255,255,255,0.3)" class="bg-icon"></uni-icons>
          </view>
          <view class="event-info">
            <text class="event-title">{{ event.title }}</text>
            <view class="event-meta">
              <uni-icons type="location" size="12" color="#909399"></uni-icons>
              <text>{{ event.location }}</text>
              <text class="divider">|</text>
              <text>{{ event.date }}</text>
            </view>
            <button class="join-btn" :disabled="event.status === 'ended'" @tap.stop="handleJoinEvent(event)">
              {{ event.status === 'ended' ? '已结束' : (event.status === 'active' ? '立即报名' : '预约提醒') }}
            </button>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 3. 课程体系 (Tab切换) -->
    <view class="course-section">
      <view class="tabs">
        <text v-for="tab in tabs" :key="tab" :class="['tab', activeTab === tab ? 'active' : '']" @tap="handleTabChange(tab)">{{ tab }}</text>
      </view>
      <view class="course-list">
        <view class="course-item" v-for="(course, index) in filteredCourses" :key="index" @tap="handleCourseTap(course)" hover-class="course-item-hover">
          <view class="course-thumb" :style="{ backgroundColor: course.color }">
            <uni-icons type="play-filled" size="30" color="rgba(255,255,255,0.5)"></uni-icons>
          </view>
          <view class="course-content">
            <text class="course-title">{{ course.title }}</text>
            <view class="course-meta">
              <text class="lecturer">{{ course.lecturer }}</text>
              <text class="students">{{ course.students }} 人已学</text>
            </view>
            <view class="course-bottom">
              <text class="price" v-if="course.price > 0">¥{{ course.price }}</text>
              <text class="price free" v-else>免费</text>
              <view class="tag">{{ course.tag }}</view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 4. 基地预约 -->
    <view class="incubation-card" @tap="handleIncubationTap" hover-class="card-hover">
      <view class="info">
        <text class="title">智媒孵化基地预约</text>
        <text class="desc">5A级直播间 / 4K导播间 / 共享工位</text>
      </view>
      <view class="book-btn">去预约</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';

const skillStats = ref([
  { label: '内容创作', percent: 85, color: '#409eff', detail: '已发布 120+ 原创作品，被引用 5k+ 次' },
  { label: '合规经营', percent: 92, color: '#67c23a', detail: '零违规记录，已通过国家网信办高级合规认证' },
  { label: '商业转化', percent: 64, color: '#f5a623', detail: '累计带货额 200w+，转化率高于行业平均 15%' },
  { label: '粉丝运营', percent: 78, color: '#909399', detail: '粉丝画像清晰，高粘度粉丝占比 35%' }
]);

const events = ref([
  { title: '2023 熊猫钓手·年度总决赛', location: '杭州', date: '12-28', statusText: '报名中', status: 'active', color: '#2b9939' },
  { title: '智媒人才·新星短视频赛', location: '上海', date: '11-15', statusText: '已结束', status: 'ended', color: '#4b6584' },
  { title: '合规直播·模拟法庭挑战', location: '北京', date: '01-10', statusText: '预热中', status: 'pending', color: '#f5a623' }
]);

const tabs = ['全部', '合规', '运营', '技术'];
const activeTab = ref('全部');

const courses = ref([
  { title: '短视频算法拆解与爆款逻辑', lecturer: '张老师', students: '1.2k', price: 0, tag: '必修', type: '运营', color: '#eef2f3' },
  { title: '网信办直播合规手册解读', lecturer: '李法官', students: '3.5k', price: 0, tag: '证书', type: '合规', color: '#f1f2f6' },
  { title: 'DaVinci Resolve 调色实战', lecturer: '阿明', students: '850', price: 199, tag: '进阶', type: '技术', color: '#dfe4ea' },
  { title: '私域流量池构建全攻略', lecturer: '王总', students: '2.1k', price: 299, tag: '实战', type: '运营', color: '#f7f1e3' }
]);

const filteredCourses = computed(() => {
  if (activeTab.value === '全部') return courses.value;
  return courses.value.filter(c => c.type === activeTab.value);
});

// 点击事件处理
const handleProfileTap = () => {
  uni.switchTab({ url: '/pages/profile/index' });
};

const handleSkillTap = (skill: any) => {
  uni.showModal({
    title: skill.label + '分析',
    content: skill.detail,
    showCancel: false
  });
};

const handleAllEvents = () => {
  uni.showToast({ title: '加载全部赛事...', icon: 'none' });
};

const handleEventDetail = (event: any) => {
  uni.showModal({
    title: event.title,
    content: `比赛地点：${event.location}\n比赛日期：${event.date}\n当前状态：${event.statusText}`,
    showCancel: false,
    confirmText: '查看规则'
  });
};

const handleJoinEvent = (event: any) => {
  if (event.status === 'ended') return;
  if (event.status === 'pending') {
    uni.showToast({ title: '预约成功，开始前将通知您', icon: 'success' });
    return;
  }
  uni.showLoading({ title: '正在校验资格...' });
  setTimeout(() => {
    uni.hideLoading();
    uni.showModal({
      title: '报名成功',
      content: '您的参赛码为：PMDS-2023-8829，请准时参加。',
      showCancel: false
    });
  }, 1000);
};

const handleTabChange = (tab: string) => {
  activeTab.value = tab;
};

const handleCourseTap = (course: any) => {
  uni.showLoading({ title: '加载课程视频...' });
  setTimeout(() => {
    uni.hideLoading();
    if (course.price > 0) {
      uni.showModal({
        title: '购买确认',
        content: `该课程需要支付 ¥${course.price}，eVIP 会员可享 8 折优惠。`,
        confirmText: '去支付'
      });
    } else {
      uni.showToast({ title: '即将开始播放', icon: 'none' });
    }
  }, 800);
};

const handleIncubationTap = () => {
  uni.showActionSheet({
    itemList: ['预约直播间', '预约工位', '申请入驻'],
    success: (res) => {
      uni.showToast({ title: '跳转预约页面...', icon: 'none' });
    }
  });
};
</script>

<style lang="scss" scoped>
.training-container {
  padding: 30rpx;
  background-color: $evip-bg-gray;
  min-height: 100vh;
}

/* 1. 技能进度卡片 */
.skill-progress-card {
  @include card-base;
  margin-bottom: 40rpx;
  .header {
    @include flex-row;
    justify-content: space-between;
    margin-bottom: 40rpx;
    .user-info {
      @include flex-row;
      .avatar-placeholder {
        width: 100rpx;
        height: 100rpx;
        background: $evip-border-color;
        border-radius: 50rpx;
        margin-right: 20rpx;
      }
      .meta {
        .name { display: block; font-size: 28rpx; font-weight: bold; color: $evip-text-main; }
        .level { font-size: 22rpx; color: $evip-primary; margin-top: 6rpx; }
      }
    }
    .score-circle {
      width: 120rpx;
      height: 120rpx;
      border: 6rpx solid $evip-primary;
      border-radius: 60rpx;
      @include flex-center;
      flex-direction: column;
      .val { font-size: 32rpx; font-weight: bold; color: $evip-primary; }
      .label { font-size: 20rpx; color: $evip-text-sub; }
    }
  }
  .progress-bars {
    .bar-item {
      margin-bottom: 24rpx;
      &:last-child { margin-bottom: 0; }
      .bar-info {
        @include flex-row;
        justify-content: space-between;
        margin-bottom: 10rpx;
        .label { font-size: 24rpx; color: $evip-text-regular; }
        .percent { font-size: 24rpx; font-weight: bold; color: $evip-text-main; }
      }
      .bar-bg {
        height: 12rpx;
        background: #f0f0f0;
        border-radius: 6rpx;
        overflow: hidden;
        .bar-fill { height: 100%; border-radius: 6rpx; transition: width 0.3s; }
      }
    }
  }
}

/* 2. 赛事滚动 */
.event-section {
  margin-bottom: 40rpx;
  .section-header {
    @include flex-row;
    justify-content: space-between;
    margin-bottom: 24rpx;
    .title { font-size: 32rpx; font-weight: bold; color: $evip-text-main; }
    .more { font-size: 24rpx; color: $evip-text-sub; }
  }
  .event-scroll {
    white-space: nowrap;
    width: 100%;
    .event-card {
      display: inline-block;
      width: 450rpx;
      @include card-base;
      margin-right: 20rpx;
      padding: 0;
      overflow: hidden;
      vertical-align: top;
      .event-img {
        height: 200rpx;
        position: relative;
        .tag {
          position: absolute;
          top: 20rpx;
          right: 20rpx;
          background: rgba(0,0,0,0.5);
          color: #fff;
          font-size: 20rpx;
          padding: 4rpx 16rpx;
          border-radius: 20rpx;
        }
      }
      .event-info {
        padding: 20rpx;
        .event-title {
          display: block;
          font-size: 26rpx;
          font-weight: bold;
          color: $evip-text-main;
          white-space: normal;
          height: 72rpx;
          @include text-ellipsis(2);
        }
        .event-meta {
          @include flex-row;
          font-size: 20rpx;
          color: $evip-text-sub;
          margin: 16rpx 0;
          .divider { margin: 0 10rpx; }
        }
        .join-btn {
          height: 60rpx;
          background: $evip-primary;
          color: #fff;
          font-size: 24rpx;
          border-radius: 30rpx;
          @include flex-center;
          &[disabled] { background: #dcdfe6; color: #fff; }
        }
      }
    }
  }
}

/* 3. 课程列表 */
.course-section {
  .tabs {
    @include flex-row;
    margin-bottom: 30rpx;
    .tab {
      font-size: 28rpx;
      color: $evip-text-sub;
      margin-right: 40rpx;
      position: relative;
      &.active {
        color: $evip-text-main;
        font-weight: bold;
        &::after {
          content: '';
          position: absolute;
          bottom: -10rpx;
          left: 50%;
          transform: translateX(-50%);
          width: 30rpx;
          height: 6rpx;
          background: $evip-primary;
          border-radius: 3rpx;
        }
      }
    }
  }
  .course-item {
    @include card-base;
    @include flex-row;
    align-items: flex-start;
    margin-bottom: 20rpx;
    .course-thumb {
      width: 180rpx;
      height: 140rpx;
      border-radius: 12rpx;
      margin-right: 24rpx;
    }
    .course-content {
      flex: 1;
      .course-title {
        display: block;
        font-size: 28rpx;
        font-weight: bold;
        color: $evip-text-main;
        margin-bottom: 12rpx;
      }
      .course-meta {
        font-size: 22rpx;
        color: $evip-text-sub;
        margin-bottom: 16rpx;
        .lecturer { margin-right: 20rpx; }
      }
      .course-bottom {
        @include flex-row;
        justify-content: space-between;
        .price {
          font-size: 28rpx;
          font-weight: bold;
          color: $evip-danger;
          &.free { color: $evip-primary; }
        }
        .tag {
          font-size: 20rpx;
          padding: 2rpx 12rpx;
          background: $evip-primary-fade;
          color: $evip-primary;
          border-radius: 4rpx;
        }
      }
    }
  }
}

/* 4. 基地预约 */
.incubation-card {
  @include card-base;
  @include flex-row;
  justify-content: space-between;
  background: linear-gradient(135deg, $evip-primary, #34d399);
  color: #fff;
  margin-top: 40rpx;
  .title { display: block; font-size: 30rpx; font-weight: bold; margin-bottom: 8rpx; }
  .desc { font-size: 22rpx; opacity: 0.9; }
  .book-btn {
    padding: 12rpx 30rpx;
    background: rgba(255,255,255,0.2);
    border: 1rpx solid #fff;
    border-radius: 30rpx;
    font-size: 24rpx;
  }
}
</style>
