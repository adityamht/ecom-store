import './Footer.css'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-bottom">
        © {new Date().getFullYear()} Luma. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer