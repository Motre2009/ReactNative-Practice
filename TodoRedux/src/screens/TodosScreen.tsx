import { useState } from 'react'
import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, Text, TextInput, View } from 'react-native'
import { useAddTodoMutation, useGetTodosQuery } from '../services/todosApi'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { addTodo as addLocalTodo, removeTodo, toggleTodo } from '../store/slices/todosSlice'
import { Todo } from '../types/todo'

export default function TodosScreen() {
    const [localTitle, setLocalTitle] = useState('')
    const [serverTitle, setServerTitle] = useState('')
    const dispatch = useAppDispatch()
    const localTodos = useAppSelector((state) => state.todos.items)
    const { data, isLoading, isFetching, isError, refetch } = useGetTodosQuery()
    const [addServerTodo, { isLoading: isAddingServer, isError: isAddError }] = useAddTodoMutation()

    const handleAddLocal = () => {
        const title = localTitle.trim()
        if (!title) {
            return
        }

        dispatch(
            addLocalTodo({
                id: Date.now(),
                title,
                completed: false,
                userId: 1,
            }),
        )
        setLocalTitle('')
    }

    const handleAddServer = async () => {
        const title = serverTitle.trim()
        if (!title) {
            return
        }

        try {
            await addServerTodo({
                title,
                completed: false,
                userId: 1,
            }).unwrap()
            setServerTitle('')
        } catch {
            return
        }
    }

    const renderServerTodo = ({ item }: { item: Todo }) => {
        const isSaved = localTodos.some((todo) => todo.id === item.id)

        return (
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardTitle} numberOfLines={2}>
                        {item.title}
                    </Text>
                    <Text style={styles.status}>{item.completed ? '✅' : '❌'}</Text>
                </View>
                {isSaved ? (
                    <View style={styles.row}>
                        <Text style={styles.savedText}>Збережено</Text>
                        <Pressable
                            accessibilityRole="button"
                            onPress={() => dispatch(removeTodo(item.id))}
                            style={({ pressed }) => [styles.smallButton, pressed && styles.pressed]}
                        >
                            <Text style={styles.smallButtonText}>✕</Text>
                        </Pressable>
                        <Pressable
                            accessibilityRole="button"
                            onPress={() => dispatch(toggleTodo(item.id))}
                            style={({ pressed }) => [styles.smallButton, pressed && styles.pressed]}
                        >
                            <Text style={styles.smallButtonText}>Перемкнути</Text>
                        </Pressable>
                    </View>
                ) : (
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => dispatch(addLocalTodo(item))}
                        style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}
                    >
                        <Text style={styles.saveButtonText}>Зберегти локально</Text>
                    </Pressable>
                )}
            </View>
        )
    }

    const renderLocalTodo = (item: Todo) => (
        <View key={item.id} style={styles.localCard}>
            <Text style={[styles.localTitle, item.completed && styles.completedTitle]} numberOfLines={2}>
                {item.title}
            </Text>
            <Pressable
                accessibilityRole="button"
                onPress={() => dispatch(toggleTodo(item.id))}
                style={({ pressed }) => [styles.checkbox, pressed && styles.pressed]}
            >
                <Text style={styles.checkboxText}>{item.completed ? '✔' : '☐'}</Text>
            </Pressable>
            <Pressable
                accessibilityRole="button"
                onPress={() => dispatch(removeTodo(item.id))}
                style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
            >
                <Text style={styles.deleteButtonText}>✕</Text>
            </Pressable>
        </View>
    )

    const renderEmpty = () => {
        if (isLoading) {
            return (
                <View style={styles.emptyState}>
                    <ActivityIndicator size="large" color="#2563eb" />
                    <Text style={styles.emptyText}>Завантаження...</Text>
                </View>
            )
        }

        if (isError) {
            return null
        }

        return (
            <View style={styles.emptyState}>
                <Text style={styles.emptyText}>Серверних завдань немає</Text>
            </View>
        )
    }

    const listHeader = (
        <View>
            <View style={styles.block}>
                <View style={styles.blockHeader}>
                    <Text style={styles.blockTitle}>Локально — {localTodos.length}</Text>
                </View>
                <View style={styles.inputRow}>
                    <TextInput
                        style={styles.input}
                        value={localTitle}
                        onChangeText={setLocalTitle}
                        placeholder="Нове локальне завдання"
                        placeholderTextColor="#9ca3af"
                        returnKeyType="done"
                        onSubmitEditing={handleAddLocal}
                    />
                    <Pressable
                        accessibilityRole="button"
                        disabled={!localTitle.trim()}
                        onPress={handleAddLocal}
                        style={({ pressed }) => [
                            styles.addButton,
                            !localTitle.trim() && styles.buttonDisabled,
                            pressed && styles.pressed,
                        ]}
                    >
                        <Text style={styles.addButtonText}>Додати локально</Text>
                    </Pressable>
                </View>
            </View>

            <View style={styles.block}>
                <View style={styles.inputRow}>
                    <TextInput
                        style={styles.input}
                        value={serverTitle}
                        onChangeText={setServerTitle}
                        placeholder="Нове серверне завдання"
                        placeholderTextColor="#9ca3af"
                        returnKeyType="done"
                        onSubmitEditing={handleAddServer}
                    />
                    <Pressable
                        accessibilityRole="button"
                        disabled={!serverTitle.trim() || isAddingServer}
                        onPress={handleAddServer}
                        style={({ pressed }) => [
                            styles.addButton,
                            (!serverTitle.trim() || isAddingServer) && styles.buttonDisabled,
                            pressed && styles.pressed,
                        ]}
                    >
                        {isAddingServer ? (
                            <ActivityIndicator size="small" color="#ffffff" />
                        ) : (
                            <Text style={styles.addButtonText}>Додати на сервер</Text>
                        )}
                    </Pressable>
                </View>
                {isAddError ? <Text style={styles.errorText}>Не вдалося додати завдання на сервер</Text> : null}
            </View>

            <Text style={styles.sectionTitle}>Серверні завдання</Text>

            {isError ? (
                <View style={styles.errorBanner}>
                    <Text style={styles.errorText}>Не вдалося завантажити серверні завдання</Text>
                    <Pressable
                        accessibilityRole="button"
                        onPress={() => {
                            refetch()
                        }}
                        style={({ pressed }) => [styles.retryButton, pressed && styles.pressed]}
                    >
                        <Text style={styles.retryButtonText}>Повторити спробу</Text>
                    </Pressable>
                </View>
            ) : null}
        </View>
    )

    const listFooter = (
        <View style={styles.block}>
            <Text style={styles.blockTitle}>Мої завдання</Text>
            {localTodos.length === 0 ? (
                <Text style={styles.emptyText}>Немає збережених завдань</Text>
            ) : (
                localTodos.map(renderLocalTodo)
            )}
        </View>
    )

    return (
        <FlatList
            data={data ?? []}
            extraData={localTodos}
            keyExtractor={(item) => String(item.id)}
            renderItem={renderServerTodo}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListHeaderComponent={listHeader}
            ListEmptyComponent={renderEmpty}
            ListFooterComponent={listFooter}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            refreshControl={
                <RefreshControl
                    refreshing={isFetching && !isLoading}
                    onRefresh={() => {
                        refetch()
                    }}
                    colors={['#2563eb']}
                    tintColor="#2563eb"
                />
            }
        />
    )
}

const styles = StyleSheet.create({
    content: {
        flexGrow: 1,
        padding: 16,
        backgroundColor: '#f3f4f6',
    },
    block: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
    },
    blockHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    blockTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 8,
        fontSize: 15,
        color: '#111827',
        backgroundColor: '#f9fafb',
    },
    addButton: {
        backgroundColor: '#2563eb',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    addButtonText: {
        color: '#ffffff',
        fontSize: 13,
        fontWeight: '600',
    },
    buttonDisabled: {
        backgroundColor: '#93c5fd',
    },
    pressed: {
        opacity: 0.65,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
        marginTop: 4,
        marginBottom: 8,
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 12,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 8,
        marginBottom: 8,
    },
    cardTitle: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: '#111827',
    },
    status: {
        fontSize: 16,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    saveButton: {
        alignSelf: 'flex-start',
        backgroundColor: '#eef2ff',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 8,
    },
    saveButtonText: {
        color: '#3730a3',
        fontSize: 13,
        fontWeight: '600',
    },
    savedText: {
        flex: 1,
        color: '#15803d',
        fontSize: 13,
        fontWeight: '600',
    },
    smallButton: {
        backgroundColor: '#f3f4f6',
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 6,
        minWidth: 34,
        alignItems: 'center',
    },
    smallButtonText: {
        color: '#374151',
        fontSize: 13,
        fontWeight: '600',
    },
    separator: {
        height: 8,
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 24,
    },
    emptyText: {
        color: '#6b7280',
        fontSize: 14,
        textAlign: 'center',
    },
    errorText: {
        color: '#b91c1c',
        fontSize: 14,
        textAlign: 'center',
    },
    errorBanner: {
        backgroundColor: '#fef2f2',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        gap: 8,
    },
    retryButton: {
        alignSelf: 'center',
        backgroundColor: '#b91c1c',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 9,
    },
    retryButtonText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
    },
    localCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#f9fafb',
        borderWidth: 1,
        borderColor: '#e5e7eb',
        borderRadius: 8,
        padding: 10,
        marginBottom: 8,
    },
    localTitle: {
        flex: 1,
        fontSize: 15,
        color: '#111827',
    },
    completedTitle: {
        textDecorationLine: 'line-through',
        color: '#6b7280',
    },
    checkbox: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#d1d5db',
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxText: {
        fontSize: 18,
    },
    deleteButton: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: '#fee2e2',
        alignItems: 'center',
        justifyContent: 'center',
    },
    deleteButtonText: {
        color: '#b91c1c',
        fontSize: 16,
        fontWeight: '700',
    },
})
