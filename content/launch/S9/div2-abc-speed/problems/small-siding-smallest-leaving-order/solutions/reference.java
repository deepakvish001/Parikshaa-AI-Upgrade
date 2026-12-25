import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest order.
    static int[] leavingOrder(int c, int[] a) {
        int n = a.length, i = 0, seen = 0, size = 0, head = 0, tail = 0, done = 0;
        int[] stack = new int[n], out = new int[n], window = new int[n];
        while (done < n) {
            int end = Math.min(n, i + c - size);
            while (seen < end) {
                while (tail > head && a[window[tail - 1]] > a[seen]) tail--;
                window[tail++] = seen++;
            }
            while (tail > head && window[head] < i) head++;
            if (size > 0 && (tail == head || stack[size - 1] < a[window[head]])) {
                out[done++] = stack[--size];  // viz: top
            } else {
                int j = window[head++];
                for (; i < j; i++) stack[size++] = a[i];
                out[done++] = a[j];  // viz: line
                i = j + 1;
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), c = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (int v : leavingOrder(c, a)) text.append(v).append(' ');
        System.out.println(text.toString().trim());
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
