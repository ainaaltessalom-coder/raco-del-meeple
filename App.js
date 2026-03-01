import React, { useState, useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Image,
} from "react-native";

import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "./firebase";
import { Animated } from "react-native";
import { ImageBackground } from "react-native";
import { TextInput } from "react-native";
import { LinearGradient } from "expo-linear-gradient";





const numeroWhatsApp = "34930013302";
const categoriesColors = {
  Familiar: "#C28C2B",     // mostassa suau
  Estratègia: "#3F6E5A",   // verd profund desaturat
  Party: "#3E5C76",        // blau grisós
  Cooperatiu: "#8B4A6F",   // rosa vi suau
  Infantil: "#A88FB7",     // lila empolsat
};
const colors = {
  brandYellow: "#f8e8c4",
  brandRed: "#a73a2b",
  textDark: "#4e5152",
};

 

function HomeScreen({ navigation }) {
  const scrollY = React.useRef(new Animated.Value(0)).current;
  const [jocObert, setJocObert] = useState(null);
  const [jocs, setJocs] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [jocModal, setJocModal] = useState(null);
  const [menuObert, setMenuObert] = useState(false);
  const menuAnim = React.useRef(new Animated.Value(-250)).current;
  const [pantallaActiva, setPantallaActiva] = useState("inici");
  const [textCerca, setTextCerca] = useState("");
 

  
useEffect(() => {
  const carregarJocs = async () => {
    const q = query(collection(db, "jocs"), orderBy("nom"));
    const querySnapshot = await getDocs(q);
    const jocsFirebase = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setJocs(jocsFirebase);
  };
 

  carregarJocs();
}, []);

    const categories = [
     "Totes",
     ...new Set(jocs.map(joc => joc.categoria)),
    ];

   const jocsFiltrats = jocs
  .filter(joc =>
    !categoriaSeleccionada ||
    categoriaSeleccionada === "Totes" ||
    joc.categoria === categoriaSeleccionada
  )
  .filter(joc =>
    joc.nom.toLowerCase().includes(textCerca.toLowerCase()) ||
    joc.categoria.toLowerCase().includes(textCerca.toLowerCase())
  );
   const jocsDestacats = jocs.filter(joc => joc.destacat === true);  


   const reservar = (joc) => {
    const missatge = `Hola! 👋 Voldria reservar el joc ${joc.nom}.`;
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(
      missatge
    )}`;
    Linking.openURL(url);
   };

   const obrirMenu = () => {
    setMenuObert(true);
    Animated.timing(menuAnim, {
     toValue: 0,
     duration: 250,
     useNativeDriver: true,
    }).start();
   };

   const tancarMenu = () => {
    Animated.timing(menuAnim, {
     toValue: -250,
     duration: 250,
     useNativeDriver: true,
    }).start(() => setMenuObert(false));
   };
  
  const noHiHaResultats =
  jocsFiltrats.length === 0 &&
  (textCerca.length > 0 || categoriaSeleccionada);

 return (
  <View style={styles.container}>
    

    {/* TOP BAR */}
    

   {pantallaActiva === "inici" && (
  <>
    <FlatList
      data={jocsFiltrats}
      keyExtractor={(item) => item.id}

      ListHeaderComponent={
        <>

        <ImageBackground
  source={{
    uri: "https://res.cloudinary.com/dejtfylpz/image/upload/v1772188654/8b24910f-fa76-41d4-a5e1-23347555cbe0_ux81ui.jpg",
  }}
  style={styles.hero}
  resizeMode="cover"
>

  {/* LOGO */}
  <View style={styles.heroLogoContainer}>
    <Image
      source={require("./assets/images/logo.png")}
      style={styles.heroLogo}
      resizeMode="contain"
    />
  </View>

  {/* DEGRADAT */}
 <LinearGradient
  start={{ x: 0.5, y: 0 }}
  end={{ x: 0.5, y: 1 }}
  colors={[
  "rgba(255,255,255,0)",
  "rgba(252,239,213,0.4)",
  "rgba(252,239,213,0.85)",
  "rgba(252,239,213,1)"
]}
locations={[0, 0.65,0.90, 1]}
  style={styles.gradient}
/>

  

  <View style={styles.heroOverlay}>

    {/* FRASE */}
    <Text style={styles.heroTitle}>
      Connecta a través del joc.
    </Text>
  
    {/* BUSCADOR */}
    <View style={styles.searchBar}>
      <Ionicons name="search-outline" size={20} color="#888" />
      <TextInput
        placeholder="Quin joc vols jugar avui?"
        placeholderTextColor="#888"
        style={styles.searchInput}
        value={textCerca}
        onChangeText={(text) => {
          setTextCerca(text);
          setCategoriaSeleccionada(null);
        }}
      />
    </View>

    <Text style={styles.heroSubtitle}>
      Tria, reserva i juga.
    </Text>

  </View>
</ImageBackground>
        
         
          {jocsDestacats.length > 0 && (
            <View style={{ marginTop: 20 }}>
            
            <Text style={styles.titolDestacats}>
          Destacats
         </Text>


              <FlatList
                 data={jocsDestacats}
                 horizontal
                 showsHorizontalScrollIndicator={false}
                 keyExtractor={(item) => item.id}

                 snapToAlignment="start"
                 decelerationRate="fast"
                 contentContainerStyle={{ paddingHorizontal: 10 }}
                 renderItem={({ item }) => (
                  <View style={styles.cardDestacat}>
                    <TouchableOpacity onPress={() => setJocModal(item)}>
                      <Image
                        source={{ uri: item.imatgeUrl }}
                        style={styles.imatgeDestacat}
              />
        <Text style={styles.nomDestacat}>
          {item.nom}
        </Text>
      </TouchableOpacity>
    </View>
  )}
/>
            </View>
          )}

          <View style={styles.filtresContainer}>
            {categories.map((cat) => {
              const color =
                cat === "Totes"
                  ? "#4e5152"
                  : categoriesColors[cat] || "#ccc";

              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => {
                   setCategoriaSeleccionada(
                   categoriaSeleccionada === cat ? null : cat
                   );
                    setTextCerca(""); // 👈 això és la clau
                }}
                  style={[
                    styles.botoFiltre,
                    {
                      backgroundColor:
                        categoriaSeleccionada === cat
                          ? color
                          : color + "33",
                    },
                  ]}
                >
                  <Text
                    style={{
                      color:
                        categoriaSeleccionada === cat
                          ? "white"
                          : color,
                      fontWeight: "600",
                    }}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </>
      }

ListEmptyComponent={
  noHiHaResultats && (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>
        Encara no tenim aquest joc…
      </Text>

      <Text style={styles.emptyText}>
        però potser et sorprèn algun altre 😉
      </Text>
    </View>
  )
}

      renderItem={({ item }) => (
  <View style={styles.card}>

    <View style={styles.cardContent}>

      {/* IMATGE */}
      <Image
        source={{ uri: item.imatgeUrl }}
        style={styles.imatgeHoritzontal}
      />

      {/* INFO */}
      <View style={styles.infoContainer}>
        <Text style={styles.nom}>{item.nom}</Text>

        <Text
          style={[
            styles.categoria,
            { color: categoriesColors[item.categoria] || "#4e5152" },
          ]}
        >
          {item.categoria}
        </Text>

        <View
          style={[
            styles.badge,
            item.disponibilitat === "Disponible"
              ? styles.badgeDisponible
              : styles.badgeNoDisponible,
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              item.disponibilitat === "Disponible"
                ? styles.badgeTextDisponible
                : styles.badgeTextNoDisponible,
            ]}
          >
            {item.disponibilitat}
          </Text>
        </View>
      </View>

      {/* BOTONS */}
      <View style={styles.botonsContainer}>

        <TouchableOpacity
          onPress={() =>
            setJocObert(jocObert === item.id ? null : item.id)
          }
        >
          <Text style={styles.iconSimple}>
            {jocObert === item.id ? "−" : "+"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botoHoritzontal,
            item.disponibilitat !== "Disponible" && styles.botoDesactivat,
          ]}
          onPress={() => reservar(item)}
          disabled={item.disponibilitat !== "Disponible"}
        >
          <Text style={styles.textBotoHoritzontal}>
            Reservar
          </Text>
        </TouchableOpacity>

      </View>

    </View>

    {/* DESPLEGABLE */}
    {jocObert === item.id && (
      <View style={styles.detalls}>
        <Text style={styles.descripcio}>
          {item.descripcio}
        </Text>

        <Text style={styles.info}>
          👥 {item.jugadors} · ⏱ {item.durada} · 🎂 {item.edat}
        </Text>
      </View>
    )}

  </View>
)}
    />
    </>
)}

{pantallaActiva === "condicions" && (
  <View style={{ padding: 30 }}>
    <Text style={{ fontSize: 20, fontWeight: "bold" }}>
      Condicions d'ús
    </Text>
    <Text style={{ marginTop: 15 }}>
      Aquí pots explicar com funciona el lloguer, devolucions,
      responsabilitats, etc.
    </Text>
  </View>
)}

{pantallaActiva === "subscripcio" && (
  <View style={{ padding: 30 }}>
    <Text style={{ fontSize: 20, fontWeight: "bold" }}>
      Subscripció
    </Text>
    <Text style={{ marginTop: 15 }}>
      Aquí pots explicar si faràs packs mensuals,
      descomptes o membresies.
    </Text>
  </View>
)}

    

       {menuObert && (
  <>
    <TouchableOpacity
      style={styles.menuOverlay}
      activeOpacity={1}
      onPress={tancarMenu}
    />

    <Animated.View
      style={[
        styles.menuContainer,
        { transform: [{ translateX: menuAnim }] },
      ]}
    >
      <Text style={styles.menuTitle}>Menú</Text>

      <TouchableOpacity
  style={styles.menuItem}
  onPress={() => {
    setPantallaActiva("inici");
    tancarMenu();
  }}
>
  <Text>Inici</Text>
     </TouchableOpacity>

      <TouchableOpacity
       style={styles.menuItem}
       onPress={() => {
        setPantallaActiva("condicions");
        tancarMenu();
      }}
>
  <Text>Condicions d'ús</Text>
     </TouchableOpacity>

      <TouchableOpacity
       style={styles.menuItem}
       onPress={() => {
        setPantallaActiva("subscripcio");
        tancarMenu();
       }}
>
  <Text>Subscripció</Text>
     </TouchableOpacity>
    
    </Animated.View>

  </>
)}
  
{jocModal && (
      <View style={styles.overlay}>
        <View style={styles.modalCard}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setJocModal(null)}
          >
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>

          <View style={styles.modalImageContainer}>
            <Image
              source={{ uri: jocModal.imatgeUrl }}
              style={styles.modalImage}
            />
          </View>

          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              {jocModal.nom}
            </Text>

            <Text style={styles.modalDescription}>
              {jocModal.descripcio}
            </Text>

            <Text style={styles.modalInfo}>
              👥 {jocModal.jugadors} · ⏱ {jocModal.durada} · 🎂 {jocModal.edat}
            </Text>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => reservar(jocModal)}
            >
              <Text style={styles.modalButtonText}>
                Reservar
              </Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    )}

  </View>

  

);
}

export default function App() {
  return <HomeScreen />;
}

const styles = StyleSheet.create({


  /* ====== GENERAL ====== */
  container: {
    flex: 1,
    backgroundColor: "#fcefd5",

  },

  subtitol: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#4e5152",
    textAlign: "flex-center",
    marginBottom: 6,
    marginTop: 20,
    marginInlineStart: 30,
  },

  descripcioHeader1: {
    fontSize: 17,
    color: "#6b6f70",
    textAlign: "flex-center",
    marginHorizontal: 30,
    marginTop: 6,
    marginBottom: 20,
    lineHeight: 20,
  },

  descripcioHeader: {
    fontSize: 12,
    color: "#6b6f70",
    textAlign: "flex-center",
    marginHorizontal: 30,
    marginTop: 6,
    marginBottom: 20,
    lineHeight: 20,
  },
  
  /* ====== MENU ====== */

  menuOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.2)",
    zIndex: 1000,
    elevation: 1000,
  },

  menuContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 250,
    height: "100%",
    backgroundColor: "white",
    paddingTop: 80,
    paddingHorizontal: 20,
    zIndex: 1001,
    elevation: 1001,
  },

  menuTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },

  menuItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  /* ====== TOP BAR ====== */
  
  hero: {
  height: 450,
  justifyContent: "Flex-end",
},

gradient: {
  ...StyleSheet.absoluteFillObject,
},

heroOverlay: {
  flex: 1,
  justifyContent: "flex-end",
  alignItems: "center",
  paddingHorizontal: 30,
  paddingTop: 20,
  paddingBottom: 60,
},

heroLogoContainer: {
  position: "absolute",
  top: 60,   // ajusta segons safe area
  width: "100%",
  alignItems: "center",
  zIndex: 2,
},

heroLogo: {
  width: 160,
  height: 50,
},

searchBar: {
  width: "100%",
  backgroundColor: "white",
  borderRadius: 30,
  paddingVertical: 12,
  paddingHorizontal: 15,
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 0,
  maxWidth: 320,

  shadowColor: "#000",
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.1,
  shadowRadius: 10,
  elevation: 5,
},

searchInput: {
  marginLeft: 10,
  flex: 1,
  fontSize: 15,
  color: "#2c2c2c",
},

searchPlaceholder: {
  marginLeft: 10,
  color: "#888",
  fontSize: 15,
},

emptyContainer: {
  padding: 40,
  alignItems: "center",
},

emptyTitle: {
  fontSize: 18,
  fontWeight: "600",
  color: "#2c2c2c",
  marginBottom: 8,
},

emptyText: {
  color: "#6b6f70",
  textAlign: "center",
  lineHeight: 20,
},


heroTitle: {
  color: "white",
  fontSize: 33,
  fontWeight: "800",
  lineHeight: 45,
  marginBottom: 12,
  textAlign: "center",
  maxWidth: 360,

  textShadowColor: "rgba(0, 0, 0, 0.7",
  textShadowOffset: { width: 0, height: 2 },
  textShadowRadius:7,  
},

heroSubtitle: {
  color: "white",
  fontWeight: "500",
  fontSize: 18,
  lineHeight: 40,
  marginBottom: 30,
  textAlign: "center",
  maxWidth: 320,

  textShadowColor: "rgba(0, 0, 0, 0.5",
  textShadowOffset: { width: 0, height: 2 },
  textShadowRadius:7,  
},

/* ====== DESTACTATS ====== */

  titolDestacats: {
  fontSize: 18,
  fontWeight: "bold",
  color: "#4e5152",
  textAlign: "flex-center",
  marginBottom: 15,
  paddingHorizontal: 20,
  marginInlineStart: 10,
},
 

cardDestacat: {
  backgroundColor: "white",
  borderRadius: 12,
  padding: 10,
  marginRight: 12,
  marginBottom: 12,
  width: 140,

  shadowColor: "#000",
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.05,
  shadowRadius: 6,
  elevation: 3,
},

imatgeDestacat: {
  width: "100%",
  height: 100,
  resizeMode: "contain",
},

nomDestacat: {
  marginTop: 8,
  fontWeight: "600",
  color: "#4e5152",
  textAlign: "center",
},

overlay: {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.15)",
  justifyContent: "center",
  alignItems: "center",
},

modalCard: {
  width: "90%",              // no 100%
  maxHeight: "85%",          // evita que surti de pantalla
  backgroundColor: "white",
  borderRadius: 20,
  overflow: "hidden",

  shadowColor: "#000",
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.08,
  shadowRadius: 20,
  elevation: 8,
},

modalImage: {
  width: "100%",
  height: 220,
  resizeMode: "contain",
  backgroundColor: "#ffffff",
  marginTop: 15,
  marginBottom: 10,
},

modalContent: {
  padding: 20,
},

modalTitle: {
  fontSize: 20,
  fontWeight: "bold",
  marginBottom: 4,
  color: "#2c2c2c",
},

modalCategoria: {
  fontWeight: "600",
  marginBottom: 8,
},

modalDescription: {
  marginVertical: 12,
  color: "#4e5152",
  lineHeight: 20,
},

modalInfo: {
  marginBottom: 16,
  color: "#4e5152",
},

modalButton: {
  backgroundColor: "#a73a2b",
  paddingVertical: 14,
  borderRadius: 12,
},

modalButtonText: {
  color: "white",
  textAlign: "center",
  fontWeight: "600",
  fontSize: 16,
},

closeButton: {
  position: "absolute",
  top: 12,
  right: 12,
  zIndex: 10,
},

closeText: {
  fontSize: 20,
  color: "#888",
},



/* ====== FILTRES ====== */


filtresContainer: {
   flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  paddingHorizontal: 20,
  marginTop: 15,
  marginBottom: 10,
},
 

botoFiltre: {
  paddingVertical: 6,
  paddingHorizontal: 14,
  borderRadius: 20,
  marginRight: 8,
  marginBottom: 8,
},

  /* ====== TARGETA ====== */
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 5,
    marginTop: 5,


    // Ombra iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 6,

    // Ombra Android
    elevation: 2,
  },

  cardContent: {
    flexDirection: "row",
    padding: 15,
    alignItems: "center",
  },

  imatgeHoritzontal: {
    width: 90,
    height: 90,
    resizeMode: "contain",
  },

  infoContainer: {
    flex: 1,
    marginLeft: 15,
  },

  nom: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4e5152",
  },

  categoria: {
    color: "#4e5152",
    marginTop: 4,
  },

  /* ====== BADGE DISPONIBILITAT ====== */
  badge: {
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
    marginTop: 6,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },

  badgeDisponible: {
    backgroundColor: "#d4edda",
  },

  badgeTextDisponible: {
    color: "#2e7d32",
  },

  badgeNoDisponible: {
    backgroundColor: "#f8d7da",
  },

  badgeTextNoDisponible: {
    color: "#a73a2b",
  },

  /* ====== COLUMNA BOTONS ====== */
  botonsContainer: {
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 90,
  },

  iconSimple: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#a73a2b",
  },

  botoHoritzontal: {
    backgroundColor: "#a73a2b",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  textBotoHoritzontal: {
    color: "white",
    fontSize: 14,
    fontWeight: "600",
  },

  botoDesactivat: {
    backgroundColor: "#bdbdbd",
  },

  /* ====== DESPLEGABLE ====== */
  detalls: {
    padding: 15,
    borderTopWidth: 1,
    borderColor: "#eee",
  },

  descripcio: {
    color: "#4e5152",
    marginBottom: 10,
  },

  info: {
    color: "#4e5152",
    fontSize: 13,
  },
});