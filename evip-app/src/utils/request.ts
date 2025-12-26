/**
 * 核心请求拦截器封装
 */

const BASE_URL = 'https://api.evip.com'; // 替换为实际生产地址

export const request = <T>(options: UniApp.RequestOptions): Promise<T> => {
  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      url: options.url.startsWith('http') ? options.url : BASE_URL + options.url,
      header: {
        ...options.header,
        'Authorization': uni.getStorageSync('token') || '',
        'Content-Type': 'application/json'
      },
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data as T);
        } else if (res.statusCode === 401) {
          // 登录过期处理
          uni.removeStorageSync('token');
          uni.navigateTo({ url: '/pages/profile/login' });
          reject(res);
        } else {
          uni.showToast({
            title: (res.data as any).message || '请求失败',
            icon: 'none'
          });
          reject(res);
        }
      },
      fail: (err) => {
        uni.showToast({
          title: '网络错误',
          icon: 'none'
        });
        reject(err);
      }
    });
  });
};
