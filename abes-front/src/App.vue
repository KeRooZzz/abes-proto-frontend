<script setup>
import axios from "axios"
import { ref, onMounted } from 'vue'

const books = ref([])
const dialog = ref(false)

const newBook = ref({
  title: "",
  author: ""
})

onMounted(async () => {
  const response = await axios.get("http://localhost:8080/books/all")
  books.value = response.data
})

const addBook = async () => {
  if (!newBook.value.title || !newBook.value.author) {
    alert("Merci de compléter tous les champs.")
    return
  }

  try {
    const response = await axios.post("http://localhost:8080/books", newBook.value)

    // Ajouter instantanément le livre dans la liste
    books.value.push(response.data)

    // Reset du formulaire
    newBook.value = { title: "", author: "" }

    // Fermer le popup
    dialog.value = false

  } catch (err) {
    console.error("Erreur lors de l'ajout du livre :", err)
  }
}
</script>

<template>
  <v-app>
    <v-container class="py-8">

      <h1 class="text-center mb-10 text-primary">
        📚 Catalogue des livres
      </h1>

      <!--
      <v-btn color="primary" class="mb-4" @click="dialog = true">
        Ajouter un livre
      </v-btn>
      -->

      <!-- Bouton custom -->
      <div class="add-btn-wrapper">
        <button class="add-btn" @click="dialog = true">
          ➕ Ajouter un livre
        </button>
      </div>

      <v-dialog v-model="dialog" max-width="500">
        <v-card>
          <v-card-title class="text-h6">
            Ajouter un nouveau livre
          </v-card-title>

          <v-card-text>
            <v-text-field
                label="Titre"
                v-model="newBook.title"
                required
            ></v-text-field>

            <v-text-field
                label="Auteur"
                v-model="newBook.author"
                required
            ></v-text-field>
          </v-card-text>

          <v-card-actions>
            <v-spacer></v-spacer>

            <v-btn variant="text" @click="dialog = false">
              Annuler
            </v-btn>

            <v-btn color="primary" @click="addBook">
              Enregistrer
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

      <v-row align="stretch" justify="center" dense class="my-2 mt-8" style="gap: 16px;">
        <v-col
            v-for="book in books"
            :key="book.id"
            cols="12"
            sm="6"
            md="4"
            lg="3"
        >
          <v-card class="book-card pa-4" elevation="3" rounded="xl">

            <v-card-title class="text-h6 font-weight-bold text-primary">
              {{ book.title }}
            </v-card-title>

            <v-card-subtitle class="text-secondary">
              {{ book.author || "Auteur inconnu" }}
            </v-card-subtitle>

            <v-card-text>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </v-card-text>

            <v-card-actions>
              <!-- <v-btn style="background: #6630ff;" variant="tonal">Voir plus</v-btn> -->
              <button class="secondary-btn">
                Voir plus
              </button>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </v-app>
</template>

<style scoped>
.book-card {
  border-radius: 16px;
  transition: 0.25s ease;
  border: 2px solid #5c27fd;
}

.book-card:hover {
  transform: translateY(-2px);
  border-color: #4201fb;
}

.add-btn-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: 30px;
}

.add-btn {
  background: #5c27fd;
  color: white;
  padding: 14px 28px;
  border-radius: 12px;
  font-size: 1.2rem;
  border: none;
  cursor: pointer;
  transition: 0.2s ease;
  font-weight: 600;
}

.add-btn:hover {
  background: #5a30d6;
  transform: translateY(-2px);
}

.secondary-btn {
  background: transparent;
  color: #5c27fd;
  border: 2px solid #5c27fd;
  padding: 8px 16px;
  border-radius: 10px;
  font-size: 0.95rem;
  cursor: pointer;
  transition: 0.25s;
  font-weight: 600;
}

.secondary-btn:hover {
  background: #5c27fd;
  color: white;
}
</style>
