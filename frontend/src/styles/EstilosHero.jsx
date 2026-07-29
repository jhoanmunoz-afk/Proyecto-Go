const EstilosHero = {
  heroSection: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '60px 20px 70px 20px',
    background: 'radial-gradient(circle at 50% 20%, rgba(16, 185, 129, 0.15) 0%, rgba(15, 23, 42, 0.95) 70%)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    position: 'relative',
    overflow: 'hidden'
  },
  badgeHero: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    color: '#34d399',
    border: '1px solid rgba(16, 185, 129, 0.25)',
    padding: '8px 16px',
    borderRadius: '9999px',
    fontSize: '12.5px',
    fontWeight: '700',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    marginBottom: '20px'
  },
  tituloHero: {
    fontWeight: '800',
    color: '#f8fafc',
    lineHeight: '1.2',
    letterSpacing: '-0.8px',
    maxWidth: '800px',
    margin: '0 0 12px 0',
    background: 'linear-gradient(135deg, #ffffff 30%, #94a3b8 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  subtituloHero: {
    color: '#94a3b8',
    fontSize: '20px',
    fontWeight: '400',
    maxWidth: '540px',
    lineHeight: '1.6',
    margin: '0 auto'
  }
};

export default EstilosHero;