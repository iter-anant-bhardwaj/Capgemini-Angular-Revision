async function getTestUsers() {
  try {
    const res = await fetch('https://api.escuelajs.co/api/v1/users');
    if (!res.ok) {
      console.error('Failed to fetch users:', res.statusText);
      return;
    }
    const users = await res.json();
    console.log(`Found ${users.length} users. Here are a few:`);
    const admin = users.find(u => u.role === 'admin');
    const customer = users.find(u => u.role === 'customer');
    
    console.log('Admin user found:', admin ? { email: admin.email, password: admin.password, role: admin.role } : 'None');
    console.log('Customer user found:', customer ? { email: customer.email, password: customer.password, role: customer.role } : 'None');
    
    if (users.length > 0) {
      console.log('Sample of other users:');
      users.slice(0, 5).forEach(u => {
        console.log(`- Email: ${u.email}, Password: ${u.password}, Role: ${u.role}`);
      });
    }
  } catch (err) {
    console.error('Error fetching users:', err);
  }
}

getTestUsers();
