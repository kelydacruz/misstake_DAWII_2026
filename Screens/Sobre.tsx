import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function Sobre({ navigation }: any) {
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.content}>
                
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>Sobre o Sistema</Text>
                </View>
                
                {/* Card Principal de Conceito */}
                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <MaterialCommunityIcons name="rocket-launch-outline" size={24} color="#1976D2" />
                        <Text style={styles.cardTitle}>Nossa Missão</Text>
                    </View>
                    <Text style={styles.text}>
                        O <Text style={styles.bold}>MissTake</Text> foi idealizado para transformar a maneira como lidamos com as falhas do cotidiano. 
                        Acreditamos que cada erro documentado é um degrau a mais na sua evolução pessoal e um passo em direção ao autoconhecimento.
                    </Text>
                </View>

                {/* Seção de Tópicos / Funcionalidades */}
                <View style={styles.infoSection}>
                    <View style={styles.topic}>
                        <View style={styles.iconCircle}>
                            <MaterialCommunityIcons name="clipboard-edit-outline" size={22} color="#42A5F5" />
                        </View>
                        <View style={styles.topicContent}>
                            <Text style={styles.topicTitle}>Registro de Falhas</Text>
                            <Text style={styles.topicText}>Documente o "Mistake" no momento em que ele ocorre para entender o contexto.</Text>
                        </View>
                    </View>

                    <View style={styles.topic}>
                        <View style={styles.iconCircle}>
                            <MaterialCommunityIcons name="lightbulb-on-outline" size={22} color="#42A5F5" />
                        </View>
                        <View style={styles.topicContent}>
                            <Text style={styles.topicTitle}>Aprendizagem</Text>
                            <Text style={styles.topicText}>Gere um "Patch" com a solução ou a lição aprendida para evitar repetições.</Text>
                        </View>
                    </View>

                    <View style={styles.topic}>
                        <View style={styles.iconCircle}>
                            <MaterialCommunityIcons name="trending-up" size={22} color="#42A5F5" />
                        </View>
                        <View style={styles.topicContent}>
                            <Text style={styles.topicTitle}>Evolução Constante</Text>
                            <Text style={styles.topicText}>Acompanhe sua linha do tempo e perceba o amadurecimento das suas decisões.</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <Text style={styles.backBtnText}>VOLTAR</Text>
                </TouchableOpacity>

                <Text style={styles.version}>Versão 1.0.0 | misstake_dawii_2026</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F8FAFC' },
    
    content: { padding: 25, alignItems: 'center' },
    
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        marginTop: 10,
        marginBottom: 25,
    },

    mainTitle: { 
        fontSize: 28, 
        fontWeight: 'bold', 
        color: '#1976D2', 
        marginLeft: 10
    },

    card: {
        backgroundColor: '#FFF', 
        padding: 22,
        borderRadius: 25,
        width: '100%',
        marginBottom: 30,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        borderLeftWidth: 6,
        borderLeftColor: '#1976D2'
    },

    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10
    },

    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1976D2',
        marginLeft: 8
    },

    text: { 
        fontSize: 15, 
        color: '#546E7A', 
        lineHeight: 24,
    },

    bold: { fontWeight: 'bold', color: '#1976D2' },

    infoSection: {
        width: '100%',
    },

    topic: {
        flexDirection: 'row',
        marginBottom: 25,
        alignItems: 'center'
    },

    iconCircle: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: '#E3F2FD',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15
    },

    topicContent: { flex: 1 },

    topicTitle: { 
        fontSize: 17, 
        fontWeight: 'bold', 
        color: '#455A64',
        marginBottom: 2
    },

    topicText: { 
        fontSize: 14, 
        color: '#78909C',
        lineHeight: 20
    },
    
    backBtn: { 
        marginTop: 20, 
        backgroundColor: '#1976D2', 
        paddingVertical: 16, 
        borderRadius: 15, 
        width: '100%', 
        alignItems: 'center',
        elevation: 2
    },
    
    backBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },

    version: {
        marginTop: 40,
        color: '#B0BEC5',
        fontSize: 12,
        marginBottom: 20
    }
});