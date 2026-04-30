import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Alert,
    ActivityIndicator
} from 'react-native';

export default function LoginScreen({ navigation }) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = () => {
        if (loading) return;

        if (email === '' || password === '') {
            Alert.alert("Error", "Please fill in all fields");
            return;
        }

        setLoading(true);

        // Simulate API delay before validating login
        setTimeout(() => {
            if (email === 'admin@gmail.com' && password === '1234') {
                Alert.alert("Welcome 🎂", "Login Successful!");
                navigation.navigate('Home'); // go to HomeScreen
            } else {
                Alert.alert("Login Failed", "Invalid email or password");
            }
            setLoading(false);
        }, 1000);
    };

    return (
        <View style={styles.container}>

            {/* HEADER */}
            <Text style={styles.title}>Hope Cake 🎂</Text>
            <Text style={styles.subtitle}>Login to continue</Text>

            {/* EMAIL INPUT */}
            <TextInput
                style={styles.input}
                placeholder="Enter Email"
                value={email}
                onChangeText={setEmail}
            />

            {/* PASSWORD INPUT */}
            <TextInput
                style={styles.input}
                placeholder="Enter Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            {/* LOGIN BUTTON */}
            <TouchableOpacity style={[styles.button, loading && styles.buttonDisabled]} onPress={handleLogin} disabled={loading}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Login</Text>}
            </TouchableOpacity>

            {/* EXTRA BUTTON */}
            <TouchableOpacity onPress={() => Alert.alert("Info", "Feature coming soon!")}>
                <Text style={styles.link}>Create Account</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF7F9',
        justifyContent: 'center',
        padding: 20,
    },

    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#FF6B8A',
    },

    subtitle: {
        textAlign: 'center',
        marginBottom: 30,
        color: '#666',
    },

    input: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 10,
        marginBottom: 15,
    },

    button: {
        backgroundColor: '#FF6B8A',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
    },

    buttonDisabled: {
        opacity: 0.7,
    },

    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },

    link: {
        textAlign: 'center',
        marginTop: 15,
        color: '#FF6B8A',
    }
});