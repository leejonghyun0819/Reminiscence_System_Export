import React, { useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { memoryColors } from '../../constants/memoryTheme';
import { INSTAGRAM_CAPTION_LIMIT } from './instagram';

interface Props {
    caption: string;
    onChange: (caption: string) => void;
    onReset: () => void;
}

export function InstagramCaptionEditor({ caption, onChange, onReset }: Props) {
    const [copyStatus, setCopyStatus] = useState('');

    const copyCaption = async () => {
        try {
            if (typeof navigator !== 'undefined' && navigator.clipboard) {
                await navigator.clipboard.writeText(caption);
                setCopyStatus('캡션을 복사했습니다.');
                return;
            }
        } catch {
            // Some browsers block access to the clipboard. Manual copy still works.
        }
        setCopyStatus('입력칸에서 문구를 선택해 직접 복사해주세요.');
    };

    return (
        <View style={styles.panel}>
            <Text style={styles.title}>게시물 캡션</Text>
            <Text style={styles.help}>
                노트에서 가져온 문구를 자유롭게 수정하세요. 게시 전에 사진과 글에 공개하고 싶지 않은 내용이 없는지 확인해주세요.
            </Text>
            <TextInput
                accessibilityLabel="인스타그램 게시물 캡션"
                placeholder="인스타그램 게시물에 붙여넣을 문구"
                placeholderTextColor={memoryColors.textMuted}
                style={styles.input}
                value={caption}
                onChangeText={(text) => { setCopyStatus(''); onChange(text); }}
                maxLength={INSTAGRAM_CAPTION_LIMIT}
                multiline
                textAlignVertical="top"
            />
            <Text style={styles.help}>{caption.length.toLocaleString()} / {INSTAGRAM_CAPTION_LIMIT.toLocaleString()}자</Text>
            <View style={styles.actions}>
                {Platform.OS === 'web' && caption.trim() ? (
                    <TouchableOpacity accessibilityRole="button" style={styles.button} onPress={copyCaption}>
                        <Text style={styles.buttonText}>캡션 복사</Text>
                    </TouchableOpacity>
                ) : null}
                <TouchableOpacity accessibilityRole="button" style={styles.button} onPress={() => { setCopyStatus(''); onReset(); }}>
                    <Text style={styles.buttonText}>노트에서 다시 가져오기</Text>
                </TouchableOpacity>
            </View>
            <Text style={styles.help} accessibilityLiveRegion="polite">
                {copyStatus || (Platform.OS === 'web' ? 'ZIP에도 caption.txt가 포함됩니다.' : '캡션을 길게 눌러 복사하거나 ZIP의 caption.txt를 열 수 있어요.')}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    panel: { backgroundColor: memoryColors.surface, borderColor: memoryColors.border, borderWidth: 1, borderRadius: 15, padding: 16, gap: 10 },
    title: { fontSize: 16, fontWeight: '800', color: memoryColors.text },
    help: { fontSize: 12, lineHeight: 18, color: memoryColors.textMuted },
    input: { minHeight: 108, borderColor: memoryColors.border, borderWidth: 1, borderRadius: 10, padding: 12, color: memoryColors.text },
    actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    button: { borderColor: memoryColors.border, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9 },
    buttonText: { fontSize: 13, fontWeight: '800', color: memoryColors.brand },
});
