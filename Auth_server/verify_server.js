// import axios from 'axios'; // using native fetch 
// Since I didn't install axios, I'll use fetch (Node 18+ has fetch) if available, or I'll install axios roughly.
// Or I'll just use http module if I want to be dependency-free, but that's verbose. 
// Let's rely on native fetch if node version allows, or just install axios temporarily?
// Node 18+ is standard now.
// If fetch is not available, I'll use a simple http request function.

const BASE_URL = 'http://localhost:5001/api';

const runTests = async () => {
    console.log('🚀 Starting Verification Tests...');

    let accessToken = '';
    let refreshToken = '';

    // 1. Register User
    try {
        console.log('\n📝 Testing Registration...');
        const res = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: 'testuser_' + Date.now(), password: 'password123' })
        });
        const data = await res.json();
        console.log('Status:', res.status);
        console.log('Response:', data);
        if (res.status === 201) console.log('✅ Registration Passed');
        else console.error('❌ Registration Failed');
    } catch (err) { console.error('❌ Registration Error:', err.message); }

    // 2. Login User
    try {
        console.log('\n🔑 Testing Login...');
        // We need the username we just created or use a fixed one? 
        // I used a dynamic one above. Let's start with a fixed one for simplicity of the script flow or variable.
        // Actually, let's just use a fixed username for the script to be re-runnable if we clear DB or handle error "already exists".
        const username = 'verify_user';

        // Try to register 'verify_user' first, ignore if exists
        await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password: 'password123' })
        });

        const res = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password: 'password123' })
        });
        const data = await res.json();
        console.log('Status:', res.status);
        if (res.status === 200 && data.accessToken) {
            console.log('✅ Login Passed');
            accessToken = data.accessToken;
            refreshToken = data.refreshToken;
        } else {
            console.log('❌ Login Failed', data);
        }
    } catch (err) { console.error('❌ Login Error:', err.message); }

    if (!accessToken) {
        console.error('⚠️ Stopping tests due to login failure.');
        return;
    }

    // 3. Save Trail
    try {
        console.log('\n💾 Testing Save Trail...');
        const res = await fetch(`${BASE_URL}/data/trails`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`
            },
            body: JSON.stringify({
                name: 'Test Trail',
                date: 'Oct 12, 2023',
                distance: '8.2 km',
                duration: '3h 10m',
                elevation: '450 m',
                difficulty: 'Intermediate',
                icon: 'hiking',
                image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=2070&auto=format&fit=crop',
                tags: ['PanoramicViews', 'Wildlife'],
                description: 'A nice test trail'
            })
        });
        const data = await res.json();
        console.log('Status:', res.status);
        if (res.status === 201) console.log('✅ Save Trail Passed');
        else console.log('❌ Save Trail Failed', data);
    } catch (err) { console.error('❌ Save Trail Error:', err.message); }

    // 4. Get Trails
    try {
        console.log('\n📂 Testing Get Trails...');
        const res = await fetch(`${BASE_URL}/data/trails`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`
            }
        });
        const data = await res.json();
        console.log('Status:', res.status);
        if (res.status === 200 && Array.isArray(data)) {
            console.log(`✅ Get Trails Passed (Found ${data.length} trails)`);
        } else {
            console.log('❌ Get Trails Failed', data);
        }
    } catch (err) { console.error('❌ Get Trails Error:', err.message); }

    // 5. Refresh Token
    try {
        console.log('\n🔄 Testing Refresh Token...');
        const res = await fetch(`${BASE_URL}/auth/refresh`, {
            headers: {
                // Assuming we send it in custom header as per implementation
                'x-refresh-token': refreshToken
            }
        });
        const data = await res.json();
        console.log('Status:', res.status);
        if (res.status === 200 && data.accessToken) {
            console.log('✅ Refresh Token Passed');
        } else {
            console.log('❌ Refresh Token Failed', data);
        }
    } catch (err) { console.error('❌ Refresh Token Error:', err.message); }

};

runTests();
