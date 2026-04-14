import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, TouchableOpacity, Alert, Modal } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { collection, addDoc, onSnapshot, query, where, deleteDoc, doc, updateDoc } from 'firebase/firestore';

export default function Home({ navigation }: any) {
  const [glitch, setGlitch] = useState('');
  const [patch, setPatch] = useState('');
  const [logs, setLogs] = useState<any[]>([]);
  const [dataFix, setDataFix] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [modalDelete, setModalDelete] = useState(false);
  const [idToDelete, setIdToDelete] = useState('');

  const colRef = collection(db, "mistakes_pastel");

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const q = query(colRef, where("userId", "==", user.uid));
    const unsub = onSnapshot(q, (snap) => {
      setLogs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, []);

  const salvarLog = async () => {
    if (!glitch || !patch) return Alert.alert("Atenção", "Preencha o erro e a solução.");

    const obj = {
      glitch,
      patch,
      data: dataFix,
      userId: auth.currentUser?.uid
    };

    try {
      if (editId) {
        await updateDoc(doc(db, "mistakes_pastel", editId), obj);
        setEditId(null);
      } else {
        await addDoc(colRef, obj);
      }
      setGlitch('');
      setPatch('');
      setDataFix(new Date());
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar os dados.");
    }
  };

  return (
    <View style={styles.container}>
      {/* Formulário de Cadastro/Edição */}
      <View style={styles.formCard}>
        <TextInput
          style={styles.input}
          placeholder="O que aconteceu?"
          value={glitch}
          onChangeText={setGlitch}
        />
        <TextInput
          style={styles.input}
          placeholder="Lição aprendida"
          value={patch}
          onChangeText={setPatch}
        />

        <TouchableOpacity style={styles.dateBtn} onPress={() => setShowPicker(true)}>
          <Text style={styles.dateText}>🗓 Data: {dataFix.toLocaleDateString()}</Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            value={dataFix}
            mode="date"
            onChange={(e, d) => { setShowPicker(false); if (d) setDataFix(d); }}
          />
        )}

        <TouchableOpacity style={styles.saveBtn} onPress={salvarLog}>
          <Text style={styles.saveBtnText}>{editId ? "ATUALIZAR" : "SALVAR APRENDIZADO"}</Text>
        </TouchableOpacity>
      </View>

      {/* Listagem de Itens (Read) */}
      <FlatList
        data={logs}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <Text style={styles.label}>Mistake</Text>
            <Text style={styles.cardTitle}>{item.glitch}</Text>

            <Text style={styles.label}>Aprendizagem</Text>
            <Text style={styles.cardPatch}>💡 {item.patch}</Text>

            <Text style={styles.label}>Data</Text>
            <Text style={styles.cardDate}>
              {item.data && item.data.seconds
                ? new Date(item.data.seconds * 1000).toLocaleDateString()
                : new Date(item.data).toLocaleDateString()}
            </Text>

            <View style={styles.actions}>
              <TouchableOpacity onPress={() => { setEditId(item.id); setGlitch(item.glitch); setPatch(item.patch); }}>
                <Text style={styles.actionEmoji}>✎</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { setIdToDelete(item.id); setModalDelete(true); }}>
                <Text style={styles.actionEmoji}>⛌</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Modal de Confirmação de Exclusão */}
      <Modal visible={modalDelete} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Remover registro?</Text>
            <Text style={styles.modalSub}>Tem certeza que deseja apagar este aprendizado?</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalDelete(false)}>
                <Text style={{ color: '#1976D2', fontWeight: 'bold' }}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmBtn} onPress={async () => { await deleteDoc(doc(db, "mistakes_pastel", idToDelete)); setModalDelete(false); }}>
                <Text style={{ color: '#FFF', fontWeight: 'bold' }}>Sim, excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Logout */}
      <TouchableOpacity onPress={async () => { await signOut(auth); navigation.replace('Login'); }}>
        <Text style={styles.logoutText}>Sair da Conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#E3F2FD' },
  formCard: { backgroundColor: '#FFF', padding: 15, borderRadius: 15, marginBottom: 20, elevation: 4 },
  input: { borderBottomWidth: 1, borderBottomColor: '#BBDEFB', padding: 10, marginBottom: 15 },
  dateBtn: { padding: 10, marginBottom: 15 },
  dateText: { color: '#1976D2', fontWeight: 'bold', fontSize: 16 },
  saveBtn: { backgroundColor: '#BBDEFB', padding: 15, borderRadius: 10, alignItems: 'center' },
  saveBtnText: { color: '#1976D2', fontWeight: 'bold' },

  // Estilo do Cartão de Mistake
  card: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
    borderLeftWidth: 5,
    borderLeftColor: '#42A5F5'
  },
  label: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#90A4AE',
    textTransform: 'uppercase',
    marginBottom: 2,
    marginTop: 8
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#1976D2' },
  cardPatch: {
    color: '#546E7A',
    fontSize: 15,
    backgroundColor: '#F0F4F8',
    padding: 8,
    borderRadius: 5,
    marginTop: 2
  },
  cardDate: { fontSize: 14, color: '#1976D2', fontWeight: '500' },

  // Ações
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#E3F2FD',
    paddingTop: 10
  },
  actionEmoji: { fontSize: 24, marginLeft: 25 },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { backgroundColor: '#FFF', padding: 25, borderRadius: 20, width: '80%', alignItems: 'center' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1976D2', marginBottom: 10 },
  modalSub: { textAlign: 'center', color: '#546E7A', marginBottom: 20 },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-around', width: '100%' },
  confirmBtn: { backgroundColor: '#EF5350', padding: 10, borderRadius: 8, minWidth: 100, alignItems: 'center' },
  cancelBtn: { padding: 10, minWidth: 100, alignItems: 'center' },

  logoutText: { textAlign: 'center', marginTop: 10, color: '#90A4AE', fontWeight: 'bold' }
});