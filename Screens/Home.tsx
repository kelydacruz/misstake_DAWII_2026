import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, TextInput, FlatList, 
  TouchableOpacity, Alert, Modal, KeyboardAvoidingView, Platform 
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { collection, addDoc, onSnapshot, query, where, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { MaterialCommunityIcons } from '@expo/vector-icons';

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

  const handleLogout = () => {
    Alert.alert("Sair", "Deseja realmente sair da conta?", [
      { text: "Cancelar", style: "cancel" },
      { text: "Sair", onPress: async () => { await signOut(auth); navigation.replace('Login'); } }
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Formulário de Cadastro */}
      <View style={styles.formCard}>
        <Text style={styles.formTitle}>{editId ? "Editar Registro" : "Novo Aprendizado"}</Text>
        
        <View style={styles.inputGroup}>
          <MaterialCommunityIcons name="alert-circle-outline" size={20} color="#42A5F5" />
          <TextInput
            style={styles.input}
            placeholder="O que aconteceu? (Erro)"
            value={glitch}
            onChangeText={setGlitch}
          />
        </View>

        <View style={styles.inputGroup}>
          <MaterialCommunityIcons name="lightbulb-on-outline" size={20} color="#42A5F5" />
          <TextInput
            style={styles.input}
            placeholder="Lição aprendida"
            value={patch}
            onChangeText={setPatch}
          />
        </View>

        <View style={styles.formRow}>
          <TouchableOpacity style={styles.dateBtn} onPress={() => setShowPicker(true)}>
            <MaterialCommunityIcons name="calendar-month" size={20} color="#1976D2" />
            <Text style={styles.dateText}>{dataFix.toLocaleDateString()}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.saveBtn, editId ? styles.editBtnActive : null]} 
            onPress={salvarLog}
          >
            <Text style={styles.saveBtnText}>{editId ? "ATUALIZAR" : "SALVAR"}</Text>
          </TouchableOpacity>
        </View>

        {showPicker && (
          <DateTimePicker
            value={dataFix}
            mode="date"
            display="default"
            onChange={(e, d) => { setShowPicker(false); if (d) setDataFix(d); }}
          />
        )}
      </View>

      {/* Listagem */}
      <FlatList
        data={logs}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.label}>ERRO REGISTRADO</Text>
                <Text style={styles.cardTitle}>{item.glitch}</Text>
              </View>
              <View style={styles.cardActions}>
                <TouchableOpacity onPress={() => { setEditId(item.id); setGlitch(item.glitch); setPatch(item.patch); }}>
                  <MaterialCommunityIcons name="pencil-outline" size={22} color="#1976D2" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => { setIdToDelete(item.id); setModalDelete(true); }} style={{marginLeft: 15}}>
                  <MaterialCommunityIcons name="trash-can-outline" size={22} color="#EF5350" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.patchBox}>
              <Text style={styles.label}>INSIGHT / SOLUÇÃO</Text>
              <Text style={styles.cardPatch}>💡 {item.patch}</Text>
            </View>

            <View style={styles.cardFooter}>
               <MaterialCommunityIcons name="clock-outline" size={14} color="#90A4AE" />
               <Text style={styles.cardDate}>
                {item.data && item.data.seconds
                  ? new Date(item.data.seconds * 1000).toLocaleDateString()
                  : new Date(item.data).toLocaleDateString()}
              </Text>
            </View>
          </View>
        )}
      />

      {/* Logout flutuante no final */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <MaterialCommunityIcons name="logout" size={20} color="#EF5350" />
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>

      {/* Modal de Exclusão */}
      <Modal visible={modalDelete} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <MaterialCommunityIcons name="alert-octagon" size={50} color="#EF5350" />
            <Text style={styles.modalTitle}>Remover Registro?</Text>
            <Text style={styles.modalSub}>Esta ação não pode ser desfeita.</Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalDelete(false)}>
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmBtn} onPress={async () => { await deleteDoc(doc(db, "mistakes_pastel", idToDelete)); setModalDelete(false); }}>
                <Text style={styles.confirmBtnText}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#F0F4F8' },
  
  // Estilo do Formulário
  formCard: { 
    backgroundColor: '#FFF', 
    padding: 20, 
    borderRadius: 25, 
    marginBottom: 20, 
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10
  },
  formTitle: { fontSize: 18, fontWeight: 'bold', color: '#1976D2', marginBottom: 15 },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E3F2FD'
  },
  input: { flex: 1, padding: 12, color: '#333' },
  formRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5 },
  dateBtn: { flexDirection: 'row', alignItems: 'center' },
  dateText: { marginLeft: 5, color: '#1976D2', fontWeight: 'bold' },
  saveBtn: { 
    backgroundColor: '#42A5F5', 
    paddingHorizontal: 25, 
    paddingVertical: 12, 
    borderRadius: 12 
  },
  editBtnActive: { backgroundColor: '#FFA726' },
  saveBtnText: { color: '#FFF', fontWeight: 'bold' },

  // Estilo dos Cards da Lista
  card: {
    backgroundColor: '#FFF',
    padding: 18,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 3,
    borderLeftWidth: 6,
    borderLeftColor: '#42A5F5',
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  cardActions: { flexDirection: 'row' },
  label: { fontSize: 9, fontWeight: 'bold', color: '#90A4AE', letterSpacing: 1, marginBottom: 4 },
  cardTitle: { fontSize: 17, fontWeight: 'bold', color: '#37474F', marginBottom: 12 },
  patchBox: { backgroundColor: '#E3F2FD', padding: 12, borderRadius: 12, marginBottom: 10 },
  cardPatch: { color: '#1976D2', fontSize: 15, fontWeight: '500' },
  cardFooter: { flexDirection: 'row', alignItems: 'center' },
  cardDate: { fontSize: 12, color: '#90A4AE', marginLeft: 4 },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { backgroundColor: '#FFF', padding: 30, borderRadius: 30, width: '85%', alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#37474F', marginTop: 15 },
  modalSub: { color: '#78909C', textAlign: 'center', marginVertical: 15 },
  modalButtons: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', marginTop: 10 },
  cancelBtn: { padding: 12, flex: 1, alignItems: 'center' },
  cancelBtnText: { color: '#90A4AE', fontWeight: 'bold' },
  confirmBtn: { backgroundColor: '#EF5350', padding: 12, flex: 1, borderRadius: 12, alignItems: 'center' },
  confirmBtnText: { color: '#FFF', fontWeight: 'bold' },

  // Logout
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 10 },
  logoutText: { color: '#EF5350', fontWeight: 'bold', marginLeft: 8 }
});