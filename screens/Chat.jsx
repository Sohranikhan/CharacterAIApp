import React, { useRef, useEffect, useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useChat } from '../hooks/useChat';

export default function Chat({ navigation, route }) {
  const { character } = route.params;
  const focusOutRef = useRef(null);
  const flatListRef = useRef(null);
  const { messages, loading, sendMessage } = useChat(character.id);
  const [inputText, setInputText] = useState('');
  const [isScrolling, setIsScrolling] = useState(false);

  // Memoize messages to prevent unnecessary re-renders
  const memoizedMessages = useMemo(() => messages, [messages]);

  // Callback to handle scrolling to the end
  const scrollToEnd = useCallback(() => {
    if (flatListRef.current && memoizedMessages.length > 0 && !isScrolling) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
        setIsScrolling(false);
      }, 150); // Slightly increased delay for reliability
    }
  }, [memoizedMessages.length, isScrolling]);

  // Scroll to end when messages change
  useEffect(() => {
    setIsScrolling(true);
    scrollToEnd();
  }, [memoizedMessages, scrollToEnd]);

  // Handle keyboard show to re-scroll
  useEffect(() => {
    const keyboardDidShow = Keyboard.addListener('keyboardDidShow', () => {
      scrollToEnd();
    });

    return () => {
      keyboardDidShow.remove();
    };
  }, [scrollToEnd]);

  // Memoize renderItem for performance
  const renderItem = useCallback(
    ({ item }) => {
      const isUser = item.sender === 'user';

      return (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: isUser ? 'flex-end' : 'flex-start',
            marginVertical: 4,
          }}
        >
          <View
            style={{
              maxWidth: '75%',
              backgroundColor: isUser ? 'lightgreen' : '#57575787',
              paddingVertical: 8,
              paddingHorizontal: 12,
              borderRadius: 16,
              borderBottomRightRadius: isUser ? 0 : 16,
              borderBottomLeftRadius: isUser ? 16 : 0,
            }}
          >
            <Text
              style={{
                color: isUser ? '#000' : '#f4f4f4ff',
                fontSize: 16,
              }}
            >
              {item.message}
            </Text>
          </View>
        </View>
      );
    },
    []
  );

  // Focus out function
  const focusOut = useCallback(() => {
    if (focusOutRef.current) {
      focusOutRef.current.blur();
    }
  }, []);

  if (loading) {
    return <Text style={{ color: '#f4f4f4ff', textAlign: 'center', marginTop: 20 }}>Loading messages...</Text>;
  }

  return (
    <View
      style={{ flex: 1, backgroundColor: '#0a0c12ff' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <View style={{ flex: 1, padding: 10 }}>
        {/* Top Bar */}
        <View
          style={{
            flexDirection: 'row',
            gap: 10,
            alignItems: 'center',
            justifyContent: 'flex-start',
          }}
        >
          <TouchableOpacity
            onPress={() => {
              focusOut();
              navigation.goBack();
            }}
            style={{ paddingRight: 10 }}
          >
            <Icon name="arrow-left" size={24} color="#f4f4f4ff" />
          </TouchableOpacity>
          <Image
            source={{ uri: character.imagePath }}
            style={{ width: 50, height: 50, borderRadius: 50 }}
          />
          <View>
            <Text
              style={{ fontWeight: 'bold', fontSize: 16, color: '#f4f4f4ff' }}
            >
              {character.name}
            </Text>
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={{ color: 'lightgreen', fontSize: 12, overflow: 'hidden' }}
            >
              Online
            </Text>
          </View>
        </View>

        {/* Chat Area */}
        <View style={{ flex: 1, marginTop: 20, paddingHorizontal: 10 }}>
          <FlatList
            ref={flatListRef}
            showsVerticalScrollIndicator={false}
            data={memoizedMessages}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 40 }}
            onMomentumScrollEnd={() => setIsScrolling(false)}
          />
        </View>

        {/* Input Area */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: 5,
            marginVertical: 5,
          }}
        >
          <TextInput
            ref={focusOutRef}
            value={inputText}
            onChangeText={setInputText}
            multiline={true}
            numberOfLines={2}
            style={{
              flex: 1,
              backgroundColor: '#2a2c32ff',
              color: '#f4f4f4ff',
              borderRadius: 50,
              paddingVertical: 17,
              paddingHorizontal: 15,
              fontSize: 16,
            }}
            placeholder="Type a message..."
            placeholderTextColor="#888"
          />
          <TouchableOpacity
            style={{
              height: 50,
              width: 50,
              borderRadius: 25,
              marginLeft: 10,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(0, 236, 130, 1)',
            }}
            onPress={() => {
              if (inputText.trim()) {
                sendMessage(inputText);
                setInputText('');
                focusOut();
                setIsScrolling(true);
                scrollToEnd();
              }
            }}
          >
            <Icon name="send" size={24} color="#000000ff" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}