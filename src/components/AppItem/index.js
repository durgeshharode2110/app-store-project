import './index.css'

const AppItem = props => {
  const {appItem} = props
  const {imageUrl, appName} = appItem
  return (
    <li className="app-item-card">
      <img src={imageUrl} className="app-item-img" alt={appName} />
      <p className="app-name">{`${appName}`}</p>
    </li>
  )
}

export default AppItem
