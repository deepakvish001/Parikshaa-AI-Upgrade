import java.io.*;
import java.util.*;

public class Main {
    // hours[i] to empty wagon i, rate[i] rupees per waiting hour. Return the least total.
    static long smallestFine(int n, int[] hours, int[] rate) {
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Integer.compare(hours[a] * rate[b], hours[b] * rate[a]));
        long later = 0, clock = 0, total = 0, saved = 0;
        for (int r : rate) later += r;
        for (int i : order) {
            clock += hours[i];
            later -= rate[i];
            total += clock * rate[i];  // viz: add
            saved = Math.max(saved, clock * rate[i] + hours[i] * later);
        }
        return total - saved;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] hours = new int[n], rate = new int[n];
        for (int i = 0; i < n; i++) {
            hours[i] = in.nextInt();
            rate[i] = in.nextInt();
        }
        System.out.println(smallestFine(n, hours, rate));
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
