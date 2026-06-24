export function validateUsername(val) {
  if (!val) return '请输入用户名'
  if (val.length < 3 || val.length > 20) return '用户名长度为 3-20 个字符'
  if (!/^[a-zA-Z0-9_]+$/.test(val)) return '用户名只能包含字母、数字和下划线'
  return ''
}

export function validateEmail(val) {
  if (!val) return '请输入邮箱'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return '邮箱格式不正确'
  return ''
}

export function validatePassword(val) {
  if (!val) return '请输入密码'
  if (val.length < 6) return '密码至少 6 位'
  return ''
}

export function validateConfirmPassword(val, password) {
  if (!val) return '请确认密码'
  if (val !== password) return '两次密码不一致'
  return ''
}

export function validateTitle(val) {
  if (!val) return '请输入作品标题'
  if (val.length < 3 || val.length > 50) return '标题长度为 3-50 个字符'
  return ''
}

export function validateDescription(val) {
  if (!val) return '请输入作品描述'
  if (val.length < 10 || val.length > 500) return '描述长度为 10-500 个字符'
  return ''
}

export function validateImages(images) {
  if (!images || images.length === 0) return '请至少上传一张图片'
  if (images.length > 9) return '最多上传 9 张图片'
  return ''
}

export function validateComment(val) {
  if (!val || !val.trim()) return '请输入评论内容'
  if (val.length > 200) return '评论内容不超过 200 个字符'
  return ''
}
