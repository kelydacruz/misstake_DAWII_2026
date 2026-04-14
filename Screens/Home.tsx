import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, TouchableOpacity, Alert, Modal } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { collection, addDoc, onSnapshot, query, where, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

export default function Home() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [titulo, setTitulo] = useState('');
  const [licao, setLicao] = useState('');
  const [erros, setErros] = useState<any[]>([]);
  const [dataResolvido, setDataResolvido] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [modalExcluir, setModalExcluir] = useState(false);
  const [idParaDeletar, setIdParaDeletar] = useState('');

  const colRef = collection(db, "mistakes");

  useEffect(() => {
    const q = query(colRef, where("userId", "==", auth.currentUser?.uid));
    const unsub = onSnapshot(q, (snap) => {
      setErros(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, []);

  const salvar = async () => {
    if (!titulo || !licao) return Alert.alert("Aviso", "Preencha os campos!");
    const obj = { titulo, licao, data: dataResolvido, userId: auth.currentUser?.uid };
    
    if (editId) {
      await updateDoc(doc(db, "mistakes", editId), obj);
      setEditId(null);
    } else {
      await addDoc(colRef, obj);
    }
    setTitulo(''); setLicao(''); setDataResolvido(new Date());
  };

  const abrirConfirmacao = (id: string) => {
    setIdParaDeletar(id);
    setModalExcluir(true);
  };

  const deletar = async () => {
    await deleteDoc(doc(db, "mistakes", idParaDeletar));
    setModalExcluir(false);
  };

  return (
    <View style={styles.container}>
      {/* Create / Update Section */}
      <TextInput style={styles.input} placeholder="Erro cometido" value={titulo} onChangeText={setTitulo} />
      <TextInput style={styles.input} placeholder="Lição aprendida" value={licao} onChangeText={setLicao} />
      
      <TouchableOpacity style={styles.dateBtn} onPress={() => setShowPicker(true)}>
        <Text>📅 Resolvido em: {dataResolvido.toLocaleDateString()}</Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker value={dataResolvido} mode="date" onChange={(e, d) => { setShowPicker(false); if(d) setDataResolvido(d); }} />
      )}

      <TouchableOpacity style={styles.saveBtn} onPress={salvar}>
        <Text style={styles.saveBtnText}>{editId ? "Atualizar" : "Salvar no Banco"}</Text>
      </TouchableOpacity>

      {/* Read Section */}
      <FlatList
        data={erros}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.titulo}</Text>
            <Text>💡 {item.licao}</Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => { setEditId(item.id); setTitulo(item.titulo); setLicao(item.licao); }}>
                <Text style={{color: 'blue'}}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => abrirConfirmacao(item.id)}>
                <Text style={{color: 'red'}}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Modal Section (Requisito: Confirmação de Exclusão) */}
      <Modal visible={modalExcluir} transparent animationType="slide">
        <View style={styles.modalCont}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Tem certeza que deseja apagar?</Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => setModalExcluir(false)}><Text>Cancelar</Text></TouchableOpacity>
              <TouchableOpacity onPress={deletar}><Text style={{color: 'red', fontWeight: 'bold'}}>APAGAR</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <TouchableOpacity onPress={async () => { await signOut(auth); navigation.replace('Login'); }}>
        <Text style={styles.logout}>Sair da Conta</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F5F5F5' },
  input: { backgroundColor: '#FFF', padding: 12, borderRadius: 5, marginBottom: 10, borderWidth: 1, borderColor: '#DDD' },
  dateBtn: { padding: 12, backgroundColor: '#E0E0E0', borderRadius: 5, marginBottom: 10, alignItems: 'center' },
  saveBtn: { backgroundColor: '#FFB300', padding: 15, borderRadius: 5, alignItems: 'center', marginBottom: 20 },
  saveBtnText: { fontWeight: 'bold', fontSize: 16 },
  card: { backgroundColor: '#FFF', padding: 15, borderRadius: 8, marginBottom: 10, elevation: 3 },
  cardTitle: { fontSize: 18, fontWeight: 'bold' },
  actions: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 },
  modalCont: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)', padding: 20 },
  modalBox: { backgroundColor: '#FFF', padding: 20, borderRadius: 10, alignItems: 'center' },
  modalTitle: { fontSize: 18, marginBottom: 20 },
  logout: { textAlign: 'center', marginTop: 20, color: 'gray' }
});