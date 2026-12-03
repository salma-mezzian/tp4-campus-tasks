
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function App() {

  const [saisie, setSaisie] = useState('');
  const [message, setMessage] = useState('');

  const [taches, setTaches] = useState([
    { id: 1, titre: 'Lire le cours', faite: false },
    { id: 2, titre: 'Installer Expo', faite: true },
  ]);

  // Calculer les tâches restantes
  const restantes = taches.filter(t => !t.faite).length;

  // Ajouter une tâche
  function ajouter() {
    if (saisie.trim() === '') {
      setMessage('Saisissez une tâche avant de valider.');
      return;
    }

    const nouvelleTache = {
      id: Date.now(),
      titre: saisie,
      faite: false,
    };

    setTaches([...taches, nouvelleTache]);
    setSaisie('');
    setMessage('Tâche ajoutée.');
  }

  // Changer le statut
  function changer(id: number) {
    const nouvelleListe = taches.map(t => {
      if (t.id === id) {
        return { ...t, faite: !t.faite };
      }
      return t;
    });

    setTaches(nouvelleListe);
    setMessage('Statut mis à jour.');
  }

  // Supprimer une tâche
  function supprimer(id: number) {
    const nouvelleListe = taches.filter(t => t.id !== id);

    setTaches(nouvelleListe);
    setMessage('Tâche supprimée.');
  }

  return (
    <View style={styles.page}>

      <Text style={styles.titre}>CampusTasks+</Text>

      <Text style={styles.sousTitre}>
        Mes tâches universitaires
      </Text>

      <TextInput
        style={styles.champ}
        placeholder="Nouvelle tâche..."
        value={saisie}
        onChangeText={setSaisie}
      />

      <Pressable style={styles.bouton} onPress={ajouter}>
        <Text style={styles.texteBouton}>Ajouter</Text>
      </Pressable>

      <Text style={styles.message}>{message}</Text>

      <Text style={styles.compteur}>
        Tâches restantes : {restantes} / {taches.length}
      </Text>

      <FlatList
        data={taches}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text>Aucune tâche pour le moment.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.carte}>

            <Text style={styles.titreCarte}>
              {item.titre}
            </Text>

            <Text>
              {item.faite ? 'Terminée' : 'À faire'}
            </Text>

            <View style={styles.actions}>

              <Pressable
                style={styles.boutonClair}
                onPress={() => changer(item.id)}
              >
                <Text>Changer</Text>
              </Pressable>

              <Pressable
                style={styles.boutonClair}
                onPress={() => supprimer(item.id)}
              >
                <Text>Supprimer</Text>
              </Pressable>

            </View>
          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  page: {
    flex: 1,
    backgroundColor: '#F2F7FD',
    padding: 20,
    paddingTop: 50,
  },

  titre: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#00235C',
  },

  sousTitre: {
    fontSize: 16,
    marginBottom: 15,
    color: '#566278',
  },

  champ: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#B8CEE8',
    padding: 12,
    borderRadius: 9,
    marginBottom: 10,
  },

  bouton: {
    backgroundColor: '#003796',
    padding: 12,
    borderRadius: 9,
    alignItems: 'center',
  },

  texteBouton: {
    color: 'white',
    fontWeight: 'bold',
  },

  message: {
    marginTop: 8,
    color: '#8C4D00',
  },

  compteur: {
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 15,
    color: '#00235C',
  },

  carte: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#DAE6F5',
  },

  titreCarte: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#00235C',
  },

  actions: {
    flexDirection: 'row',
    marginTop: 10,
  },

  boutonClair: {
    backgroundColor: '#E7F0FF',
    padding: 10,
    borderRadius: 7,
    marginRight: 10,
  },

});
