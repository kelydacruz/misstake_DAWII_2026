import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';
import LogoApp from '../assets/icon.png'; //

export default function Sobre({ navigation }: any) {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Image source={LogoApp} style={styles.image} />
                <Text style={styles.title}>Sobre</Text>
                <Text style={styles.text}>
                    O MissTake nasceu da ideia de que errar faz parte do processo de evolução.
                    Este aplicativo permite que você documente falhas e a solução encontrada, transformando "bugs" em conhecimento valioso.
                </Text>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <Text style={styles.backBtnText}>Voltar</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F0F4F8' },
    content: { padding: 20, alignItems: 'center' },
    image: { width: 150, height: 150, borderRadius: 20, marginBottom: 20 },
    title: { fontSize: 22, fontWeight: 'bold', color: '#1976D2', marginBottom: 15 },
    text: { fontSize: 16, color: '#546E7A', textAlign: 'center', lineHeight: 24 },
    backBtn: { marginTop: 30, backgroundColor: '#BBDEFB', padding: 15, borderRadius: 10, width: '100%', alignItems: 'center' },
    backBtnText: { color: '#1976D2', fontWeight: 'bold' }
});