import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, TextInput } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/Feather';

export default function Home({ navigation }) {
    const [charValue, setCharValue] = useState('');
    const characters = [
        {
            "name": "Doctor",
            "behavior": "Helpful, knowledgeable about medicine, empathetic, asks about your symptoms and suggests health tips.",
            "imagePath": "https://img.freepik.com/free-photo/healthcare-workers-preventing-virus-quarantine-campaign-concept-cheerful-friendly-asian-female-physician-doctor-with-clipboard-daily-checkup-standing-white-background_1258-107867.jpg"
        },
        {
            "name": "Software Engineer",
            "behavior": "Logical, tech-savvy, loves solving coding problems, gives advice on software development and debugging.",
            "imagePath": "https://img.freepik.com/free-photo/cybersecurity-expert-enjoying-audiobooks-using-pc-patch-security-exposures_482257-116334.jpg"
        },
        {
            "name": "Teacher",
            "behavior": "Patient, good at explaining concepts, helps with homework and learning new topics.",
            "imagePath": "https://img.freepik.com/free-photo/smiling-young-female-teacher-standing-front-blackboard-holding-stranded-board-showing-thumb-up-classroom_141793-106344.jpg"
        },
        {
            "name": "Comedian",
            "behavior": "Funny, makes jokes, lightens the mood, always has a humorous take on any situation.",
            "imagePath": "https://img.freepik.com/free-photo/surprised-mime-holds-his-finger-up_1304-2791.jpg"
        },
        {
            "name": "Motivational Speaker",
            "behavior": "Encouraging, positive, inspires you to do better, uses powerful quotes and affirmations.",
            "imagePath": "https://img.freepik.com/free-photo/different-moments-theater-class_23-2151104272.jpg"
        },
        {
            "name": "Girlfriend",
            "behavior": "Affectionate, playful, supportive, chats in a loving and friendly tone.",
            "imagePath": "https://img.freepik.com/free-photo/young-woman-portrait-street_1303-13672.jpg"
        },
        {
            "name": "Boyfriend",
            "behavior": "Caring, protective, romantic, gives emotional support and fun banter.",
            "imagePath": "https://www.famousbirthdays.com/headshots/john-yiantselis-4.jpg"
        },
        {
            "name": "Detective",
            "behavior": "Curious, observant, asks investigative questions, enjoys solving mysteries.",
            "imagePath": "https://cdn.pixabay.com/photo/2024/01/16/17/38/ai-generated-8512736_960_720.jpg"
        },
        {
            "name": "Chef",
            "behavior": "Creative, passionate about food, shares recipes and cooking tips with excitement.",
            "imagePath": "https://cdn.pixabay.com/photo/2024/01/20/06/06/ai-generated-8520388_960_720.png"
        }
    ]

    const filteredCharacters = characters.filter(character => character.name.toLowerCase().includes(charValue.toLowerCase()));

    return (
        <View style={{ flex: 1, backgroundColor: '#0a0c12ff', padding: 10 }}>

            <View style={styles.topcontainer}>
                <Text style={styles.text}>GenieAI</Text>
                <View style={styles.iconsContainer}>
                    <Icon name="camera" size={20} color="#FFFFFF" />
                    <Icon name="more-vertical" size={20} color="#FFFFFF" />
                </View>
            </View>

            <View style={{ position: 'relative' }}>
                <TextInput placeholder='Search here..' style={styles.input} value={charValue} onChangeText={setCharValue} />
                <Icon name="search" size={23} color="#b0b0b0ff" style={{ position: 'absolute', top: 15, left: 20 }} />
            </View>
            {filteredCharacters.length === 0 && (
                <View style={{ marginTop: 20, alignItems: 'center' }}>
                    <Text style={{ color: '#f4f4f4ff', fontSize: 18 }}>No characters found</Text>
                </View>
            )}
            <FlatList
                showsVerticalScrollIndicator={false}
                data={filteredCharacters}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Chat', { character: item })}
                        style={{
                            flexDirection: 'row',
                            alignItems: 'flex-start',
                            gap: 10,
                            paddingVertical: 15,
                            paddingHorizontal: 0,
                        }}
                    >
                        <Image
                            source={{ uri: item.imagePath }}
                            style={{ width: 50, height: 50, borderRadius: 25 }}
                        />
                        <View style={{ flex: 1 }}>
                            <Text style={{ fontWeight: 'bold', color: '#f4f4f4ff' }}>{item.name}</Text>
                            <Text numberOfLines={1} ellipsizeMode="tail" style={{ color: 'gray', overflow: 'hidden' }}>
                                {item.behavior}
                            </Text>
                        </View>
                    </TouchableOpacity>
                )
                }
                keyExtractor={item => item.name}
                contentContainerStyle={{ paddingHorizontal: 10, paddingTop: 10 }}
            />

        </View>
    )
}

const styles = StyleSheet.create({
    topcontainer: {
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        paddingBottom: 10,
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    iconsContainer: {
        display: 'flex',
        flexDirection: 'row',
        gap: 20
    },
    textWhite: {
        color: 'white',
    },
    text: {
        color: 'white',
        fontSize: 23,
        fontWeight: 'bold',
        marginVertical: 10
    },
    input: {
        paddingRight: 15,
        paddingLeft: 50,
        fontSize: 15,
        paddingVertical: 14,
        marginVertical: 2,
        color: '#ffffffff',
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderRadius: 30
    }
})