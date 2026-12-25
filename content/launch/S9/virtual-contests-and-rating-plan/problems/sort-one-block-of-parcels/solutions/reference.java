import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the weight at place i (0-based). Return the number of different rows.
    static long countRows(int n, int[] a) {
        int[] head = new int[n];
        int[] next = new int[n];
        int[] st = new int[n];
        int top = 0;
        java.util.Arrays.fill(head, -1);
        for (int i = 0; i < n; i++) {
            while (top > 0 && a[st[top - 1]] > a[i]) {
                int gone = st[--top];
                next[gone] = head[i];
                head[i] = gone;
            }
            st[top++] = i;
        }
        int[] tree = new int[n + 1];
        int[] bigger = new int[n];
        int size = 0;
        long total = 1;
        for (int r = 0; r < n; r++) {
            for (int left = head[r]; left >= 0; left = next[left])
                for (int k = left + 1; k <= n; k += k & -k) tree[k]++;
            while (size > 0 && a[bigger[size - 1]] <= a[r]) size--;
            int found = 0;
            for (int k = size == 0 ? 0 : bigger[size - 1] + 1; k > 0; k -= k & -k) found += tree[k];
            total += found;  // viz: count
            bigger[size++] = r;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countRows(n, a));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
