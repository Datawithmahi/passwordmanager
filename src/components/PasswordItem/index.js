import './index.css'

const PasswordItem = props => {
  const {details, deletePassword, showPasswords} = props
  const {id, website, username, password} = details

  const onDelete = () => {
    deletePassword(id)
  }

  return (
    <li className="password-item">
      <div>
        <p>{website}</p>
        <p>{username}</p>

        {showPasswords ? (
          <p>{password}</p>
        ) : (
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
            alt="stars"
          />
        )}
      </div>

      <button data-testid="delete" onClick={onDelete} type="button">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
        />
      </button>
    </li>
  )
}

export default PasswordItem
