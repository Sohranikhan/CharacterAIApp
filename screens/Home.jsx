import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, TextInput } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/Feather';
import characters from '../data/characters';

export default function Home({ navigation }) {
    const [charValue, setCharValue] = useState('');
   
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