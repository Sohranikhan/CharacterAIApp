import { View, Text, Image, Touchable, TouchableOpacity, FlatList } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Feather';

export default function Chat({ navigation, route }) {
  const { character } = route.params;
    return (
        <View style={{ flex: 1, backgroundColor: '#0a0c12ff', padding: 10}}>
        {/* Top Bar */}
        <View style={{
            display: 'flex',
            flexDirection: 'row',
            gap: 10,
            alignItems: 'center',
            justifyContent: 'flex-start',
        }}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ paddingRight: 10 }}> 
            <Icon name="arrow-left" size={24} color="#f4f4f4ff" />
            </TouchableOpacity>
            <Image source={{ uri: character.imagePath }} style={{ width: 50, height: 50 , borderRadius: 50 }} />
            <View>
                <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#f4f4f4ff' }}>{character.name}</Text>
                <Text numberOfLines={1} ellipsizeMode="tail" style={{ color: 'lightgreen', fontSize: 12, overflow: 'hidden' }}>
                 Online
                </Text>
            </View>
        </View>

        {/* Chat Area */}
        <View style={{ flex: 1, marginTop: 20 }}>
            <FlatList
                data={character.messages}
                renderItem={({ item }) => (
                    <View style={{ marginBottom: 10 }}>
                        <Text style={{ color: '#f4f4f4ff' }}>{item.sender}: {item.text}</Text>
                    </View>
                )}
                keyExtractor={item => item.id}
            />
        </View>

        </View>
    )
}