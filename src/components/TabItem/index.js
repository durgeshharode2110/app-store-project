import './index.css'

const TabItem = props => {
  const {tabItem, applyTab, istabActive} = props
  const {tabId, displayText} = tabItem
  const onChangeTab = () => {
    applyTab(tabId)
  }
  return (
    <li>
      <button
        className={istabActive ? 'active-tab' : 'tab-Item'}
        type="button"
        onClick={onChangeTab}
      >
        {`${displayText}`}
      </button>
    </li>
  )
}

export default TabItem
