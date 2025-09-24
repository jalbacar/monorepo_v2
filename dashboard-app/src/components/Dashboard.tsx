import React, { useState, useEffect } from 'react';
import { User, formatDate } from 'shared-lib';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

interface DashboardStats {
  totalUsers: number;
  activeProjects: number;
  completedTasks: number;
  revenue: string;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    activeProjects: 0,
    completedTasks: 0,
    revenue: '$0'
  });

  useEffect(() => {
    // Simulate loading dashboard data
    setTimeout(() => {
      setStats({
        totalUsers: 1247,
        activeProjects: 23,
        completedTasks: 156,
        revenue: '$45,230'
      });
    }, 1000);
  }, []);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Dashboard</h1>
          <div className="user-info">
            <span>Bienvenido, {user.name}</span>
            <span className="user-role">({user.role})</span>
            <button onClick={onLogout} className="logout-btn">
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>Usuarios Totales</h3>
              <p className="stat-number">{stats.totalUsers.toLocaleString()}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>Proyectos Activos</h3>
              <p className="stat-number">{stats.activeProjects}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h3>Tareas Completadas</h3>
              <p className="stat-number">{stats.completedTasks}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3>Ingresos</h3>
              <p className="stat-number">{stats.revenue}</p>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="content-section">
            <h2>Actividad Reciente</h2>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-icon">📝</div>
                <div className="activity-details">
                  <p>Nueva tarea creada: "Implementar autenticación"</p>
                  <span className="activity-time">{formatDate(new Date())}</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">🎯</div>
                <div className="activity-details">
                  <p>Proyecto completado: "Rediseño de UI"</p>
                  <span className="activity-time">{formatDate(new Date(Date.now() - 3600000))}</span>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon">👤</div>
                <div className="activity-details">
                  <p>Nuevo usuario registrado</p>
                  <span className="activity-time">{formatDate(new Date(Date.now() - 7200000))}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="content-section">
            <h2>Información del Usuario</h2>
            <div className="user-details">
              <p><strong>ID:</strong> {user.id}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Nombre:</strong> {user.name}</p>
              <p><strong>Rol:</strong> {user.role}</p>
              <p><strong>Último acceso:</strong> {formatDate(new Date())}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;