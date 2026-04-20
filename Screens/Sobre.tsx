import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';

export default function Sobre({ navigation }: any) {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                
                <Text style={styles.mainTitle}>Sobre o Sistema</Text>
                
                {/* Card Principal de Conceito */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Nossa Missão</Text>
                    <Text style={styles.text}>
                        O <Text style={styles.bold}>MissTake</Text> foi idealizado para transformar a maneira como lidamos com as falhas do cotidiano. 
                        Acreditamos que cada erro documentado é um degrau a mais na sua evolução pessoal e um passo em direção ao autoconhecimento.
                    </Text>
                </View>

                {/* Seção de Tópicos / Funcionalidades */}
                <View style={styles.infoSection}>
                    <View style={styles.topic}>
                        <View style={styles.topicContent}>
                            <Text style={styles.topicTitle}>Registro de Falhas</Text>
                            <Text style={styles.topicText}>Documente o "Mistake" no momento em que ele ocorre para entender o contexto.</Text>
                        </View>
                    </View>

                    <View style={styles.topic}>
                        <View style={styles.topicContent}>
                            <Text style={styles.topicTitle}>Aprendizagem</Text>
                            <Text style={styles.topicText}>Gere um "Patch" com a solução ou a lição aprendida para evitar que o erro se repita.</Text>
                        </View>
                    </View>

                    <View style={styles.topic}>
                        <View style={styles.topicContent}>
                            <Text style={styles.topicTitle}>Evolução Constante</Text>
                            <Text style={styles.topicText}>Acompanhe sua linha do tempo e perceba como suas decisões estão amadurecendo.</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <Text style={styles.backBtnText}>Voltar</Text>
                </TouchableOpacity>

                <Text style={styles.version}>Versão 1.0.0 | mistake2026</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FFFFFF' },
    
    content: { padding: 25, alignItems: 'center' },
    
    mainTitle: { 
        fontSize: 28, 
        fontWeight: 'bold', 
        color: '#1976D2', 
        marginTop: 10,
        marginBottom: 25,
        alignSelf: 'flex-start'
    },

    card: {
        backgroundColor: '#E3F2FD', 
        padding: 22,
        borderRadius: 20,
        width: '100%',
        marginBottom: 30,
        borderLeftWidth: 6,
        borderLeftColor: '#1976D2'
    },

    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1976D2',
        marginBottom: 10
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
        marginBottom: 25,
        paddingLeft: 10,
        borderLeftWidth: 1,
        borderLeftColor: '#E3F2FD'
    },

    topicContent: { flex: 1 },

    topicTitle: { 
        fontSize: 17, 
        fontWeight: 'bold', 
        color: '#455A64',
        marginBottom: 4
    },

    topicText: { 
        fontSize: 14, 
        color: '#90A4AE',
        lineHeight: 20
    },
    
    backBtn: { 
        marginTop: 30, 
        backgroundColor: '#1976D2', 
        padding: 16, 
        borderRadius: 12, 
        width: '100%', 
        alignItems: 'center',
    },
    
    backBtnText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },

    version: {
        marginTop: 40,
        color: '#CFD8DC',
        fontSize: 12,
        marginBottom: 20
    }
});