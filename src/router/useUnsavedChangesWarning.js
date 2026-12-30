import { ref, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useConfirm } from 'primevue/useconfirm'

export function useUnsavedChangesWarning() {
  const isDataModified = ref(false)
  const router = useRouter()
  const confirmation = useConfirm()

  const handleBeforeUnload = (e) => {
    if (isDataModified.value) {
      const confirmationMessage = '您有未儲存的變更，確定要離開此頁面嗎？'
      e.returnValue = confirmationMessage
      return confirmationMessage
    }
  }

  const showConfirmationDialog = (next) => {
    confirmation.require({
      message: '排序尚未儲存，確定要離開嗎?',
      header: ' ',
      icon: '',
      accept: () => {
        next() // 使用者確認離開
      },
      reject: () => {
        next(false) // 使用者取消
      },
      acceptLabel: '離開',
      rejectLabel: '取消'
    })
  }
  const registerRouteGuard = () => {
    const unregister = router.beforeEach((to, from, next) => {
      if (isDataModified.value) {
        showConfirmationDialog(next)
      } else {
        next()
      }
    })

    onBeforeUnmount(() => {
      unregister()
      window.removeEventListener('beforeunload', handleBeforeUnload)
    })

    window.addEventListener('beforeunload', handleBeforeUnload)
  }

  return {
    isDataModified,
    registerRouteGuard
  }
}