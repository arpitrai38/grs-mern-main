import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaGraduationCap, FaUserShield, FaArrowRight, FaShieldAlt, FaUniversity, FaUserPlus } from 'react-icons/fa';

const LoginPortal = () => {
  const { user, role } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      if (role === 'superadmin') navigate('/admin/manage-entities', { replace: true });
      else if (role === 'admin') navigate('/admin/dashboard', { replace: true });
      else navigate('/student/dashboard', { replace: true });
    }
  }, [user, role, navigate]);

  return (
    <div className="auth-wrapper animate-fade">
      <div className="auth-card auth-card-wide" style={{ maxWidth: '960px' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
          <div style={{
            background: 'var(--primary-light)',
            color: 'var(--primary)',
            width: '64px',
            height: '64px',
            borderRadius: '20px',
            display: 'grid',
            placeItems: 'center',
            margin: '0 auto 1.25rem',
            border: '1px solid rgba(62, 63, 216, 0.2)'
          }}>
            <FaShieldAlt size={30} />
          </div>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: '700',
            fontSize: '0.82rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--primary)'
          }}>
            Select Access Portal
          </span>
          <h2 style={{ fontSize: '2.1rem', marginTop: '0.25rem', marginBottom: '0.45rem' }}>
            How would you like to Sign In?
          </h2>
          <p style={{ color: 'var(--text-body)', fontSize: '0.95rem', maxWidth: '480px', margin: '0 auto' }}>
            Choose your account type to open the Student Grievance Workspace or the Institutional Admin Console.
          </p>
        </div>

        <div className="grid grid-3" style={{ gap: '1.35rem' }}>
          {/* Student Login Option */}
          <div
            onClick={() => navigate('/student/login')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigate('/student/login'); }}
            style={{
              background: '#FFFFFF',
              border: '2px solid var(--border)',
              borderTop: '4px solid var(--primary)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.85rem',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
              boxShadow: 'var(--shadow-sm)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
              e.currentTarget.style.borderColor = 'var(--primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}
          >
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '16px',
              background: 'var(--primary)',
              color: '#FFFFFF',
              display: 'grid',
              placeItems: 'center',
              marginBottom: '1.15rem',
              boxShadow: 'var(--shadow-primary)'
            }}>
              <FaGraduationCap size={26} />
            </div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>Student Login</h3>
            <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', lineHeight: 1.55, marginBottom: '1.5rem', flexGrow: 1 }}>
              Submit grievances, attach evidence, view analytics, and track resolution progress with your college credentials.
            </p>
            <Link
              to="/student/login"
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.8rem' }}
              onClick={(e) => e.stopPropagation()}
            >
              Continue as Student <FaArrowRight size={13} />
            </Link>
            <div style={{ textAlign: 'center', marginTop: '0.85rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              New student?{' '}
              <Link to="/register" onClick={(e) => e.stopPropagation()} style={{ color: 'var(--primary)', fontWeight: '700' }}>
                Register here
              </Link>
            </div>
          </div>

          {/* Admin / Super Admin Login Option */}
          <div
            onClick={() => navigate('/admin/login')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigate('/admin/login'); }}
            style={{
              background: '#FFFFFF',
              border: '2px solid var(--border)',
              borderTop: '4px solid var(--text-heading)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.85rem',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
              boxShadow: 'var(--shadow-sm)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
              e.currentTarget.style.borderColor = 'var(--text-heading)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}
          >
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '16px',
              background: 'var(--text-heading)',
              color: '#FFFFFF',
              display: 'grid',
              placeItems: 'center',
              marginBottom: '1.15rem',
              boxShadow: '0 10px 25px rgba(30, 34, 41, 0.2)'
            }}>
              <FaUserShield size={24} />
            </div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>Admin Login</h3>
            <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', lineHeight: 1.55, marginBottom: '1.5rem', flexGrow: 1 }}>
              College administrators and super admins sign in here to manage grievances, students, analytics, and system entities.
            </p>
            <Link
              to="/admin/login"
              className="btn btn-dark"
              style={{ width: '100%', padding: '0.8rem' }}
              onClick={(e) => e.stopPropagation()}
            >
              Continue as Admin <FaArrowRight size={13} />
            </Link>
            <div style={{ textAlign: 'center', marginTop: '0.85rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              New college?{' '}
              <Link to="/register-college" onClick={(e) => e.stopPropagation()} style={{ color: 'var(--primary)', fontWeight: '700' }}>
                <FaUniversity size={11} style={{ marginRight: '3px', verticalAlign: 'middle' }} />
                Onboard Institution
              </Link>
            </div>
          </div>

          {/* Student Register Option Box */}
          <div
            onClick={() => navigate('/register')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigate('/register'); }}
            style={{
              background: '#FFFFFF',
              border: '2px solid var(--border)',
              borderTop: '4px solid #10B981',
              borderRadius: 'var(--radius-lg)',
              padding: '1.85rem',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
              boxShadow: 'var(--shadow-sm)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
              e.currentTarget.style.borderColor = '#10B981';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              e.currentTarget.style.borderColor = 'var(--border)';
            }}
          >
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '16px',
              background: '#10B981',
              color: '#FFFFFF',
              display: 'grid',
              placeItems: 'center',
              marginBottom: '1.15rem',
              boxShadow: '0 10px 24px -4px rgba(16, 185, 129, 0.35)'
            }}>
              <FaUserPlus size={24} />
            </div>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>Student Register</h3>
            <p style={{ color: 'var(--text-body)', fontSize: '0.9rem', lineHeight: 1.55, marginBottom: '1.5rem', flexGrow: 1 }}>
              Don't have a student account yet? Open the student signup form and register under your college.
            </p>
            <Link
              to="/register"
              className="btn"
              style={{ width: '100%', padding: '0.8rem', background: '#10B981', color: '#FFFFFF' }}
              onClick={(e) => e.stopPropagation()}
            >
              Open Student Form <FaArrowRight size={13} />
            </Link>
            <div style={{ textAlign: 'center', marginTop: '0.85rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Already registered?{' '}
              <Link to="/student/login" onClick={(e) => e.stopPropagation()} style={{ color: '#065F46', fontWeight: '700' }}>
                Student Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPortal;
