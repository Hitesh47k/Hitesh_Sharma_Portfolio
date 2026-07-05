import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'users.json');

function loadUsers(): any[] {
  if (fs.existsSync(DB_FILE)) {
    try {
      const data = fs.readFileSync(DB_FILE, 'utf8');
      return JSON.parse(data);
    } catch (e) {
      return [];
    }
  }
  return [];
}

function saveUsers(users: any[]) {
  fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2), 'utf8');
}

export async function getDb() {
  const users = loadUsers();
  const adminExists = users.find(u => u.role === 'admin');
  
  if (!adminExists) {
    const hashedAdminPassword = await bcrypt.hash('admin123', 10);
    users.push({
      id: 1,
      name: 'System Administrator',
      username: 'admin',
      email: 'admin@example.com',
      mobile: '',
      password: hashedAdminPassword,
      role: 'admin',
      created_at: new Date().toISOString()
    });
    saveUsers(users);
  }

  return {
    get: async (query: string, params: any[]) => {
      const currentUsers = loadUsers();
      if (query.includes('email = ? OR username = ?') && query.includes('role = ?')) {
        return currentUsers.find(u => (u.email === params[0] || u.username === params[1]) && u.role === params[2]);
      }
      if (query.includes('email = ? OR username = ?')) {
        return currentUsers.find(u => u.email === params[0] || u.username === params[1]);
      }
      if (query.includes('id = ?')) {
        return currentUsers.find(u => u.id === params[0]);
      }
      return null;
    },
    run: async (query: string, params: any[]) => {
      const currentUsers = loadUsers();
      if (query.includes('INSERT INTO users')) {
        currentUsers.push({
          id: currentUsers.length + 1,
          name: params[0],
          username: params[1],
          email: params[2],
          mobile: params[3],
          password: params[4],
          role: params[5],
          created_at: new Date().toISOString()
        });
        saveUsers(currentUsers);
      }
    }
  };
}
